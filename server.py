#!/usr/bin/env python3
"""server.py — Backend do Colab AI Studio para Google Colab (stdlib apenas).

Serve a UI Material 3 Expressive (assets/web) e a API completa:
  GET  /api/health  /api/system  /api/models  /api/models/status
  POST /api/chat (SSE, streaming)  /api/tools/execute
  POST /api/models/load|unload|download|upload|delete
  POST /api/providers/test|models   (proxy p/ evitar CORS e esconder a chave do log)

Uso no Colab (1 célula):  python3 server.py --port 7860
Uso local p/ teste:       HOST=0.0.0.0 PORT=7860 python3 server.py
Modelos locais usam llama-cpp-python (opcional, carregado sob demanda) com
as configurações do ai_optimizer.py (RAM mínima + TPS máxima).
"""
from __future__ import annotations

import argparse, gc, html, json, os, re, shutil, subprocess, sys, threading, time, urllib.error, urllib.parse, urllib.request, uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ai_optimizer as opt  # noqa: E402

ROOT = Path(__file__).parent.resolve()
WEB_DIR = ROOT / "assets" / "web"
WORKSPACE = Path(os.environ.get("CAS_WORKSPACE", "/content" if Path("/content").exists() else str(ROOT))).resolve()
MODEL_DIR = Path(os.environ.get("CAS_MODEL_DIR", str(WORKSPACE / "models")))

STATE = {"model": None, "model_path": None, "settings": None, "lock": threading.Lock(),
         "cancel": {}, "downloads": {}}
ALLOWED_FILE_ROOTS = [WORKSPACE, ROOT, Path.home() / "Downloads", Path("/content")]


def model_dirs():
    dirs = [MODEL_DIR, WORKSPACE, ROOT, Path.home() / "Downloads", Path("/sdcard/Download")]
    out = []
    for d in dirs:
        try:
            if d.is_dir() and d not in out:
                out.append(d)
        except Exception:
            pass
    return out


def list_gguf():
    found, seen = [], set()
    for d in model_dirs():
        try:
            files = sorted(d.glob("*.gguf")) if d == MODEL_DIR or d.name == "models" else \
                [p for p in d.glob("*.gguf")]
        except Exception:
            continue
        for p in files:
            rp = str(p)
            if rp in seen:
                continue
            seen.add(rp)
            try:
                size = p.stat().st_size
            except Exception:
                size = 0
            found.append({"name": p.name, "path": rp, "size": size,
                          "size_gb": round(size / 1024 ** 3, 3), "quant": opt.parse_quant(p)})
    return found


def gpu_info():
    exe = shutil.which("nvidia-smi")
    if not exe:
        return None
    try:
        out = subprocess.run([exe, "--query-gpu=name,memory.total", "--format=csv,noheader"],
                             capture_output=True, text=True, timeout=8).stdout.strip()
        if out:
            name, mem = [x.strip() for x in out.splitlines()[0].split(",")]
            return {"name": name, "vram_mb": int(float(mem.replace(" MiB", "")))}
    except Exception:
        pass
    return None


def system_info():
    info = {"platform": sys.platform, "python": sys.version.split()[0],
            "cpu_count": opt.cpu_count(), "cpu": os.uname().machine if hasattr(os, "uname") else "",
            "ram_total_gb": round(opt.total_ram_bytes() / 1024 ** 3, 2),
            "ram_free_gb": round(opt.available_ram_bytes() / 1024 ** 3, 2),
            "gpu": gpu_info(), "workspace": str(WORKSPACE), "model_dir": str(MODEL_DIR),
            "has_llama_cpp": _has_mod("llama_cpp"), "model_loaded": STATE["model_path"],
            "disk_free_gb": round(shutil.disk_usage(WORKSPACE).free / 1024 ** 3, 1) if WORKSPACE.exists() else None}
    return info


def _has_mod(name):
    try:
        __import__(name)
        return True
    except Exception:
        return False


# ---------------------------------------------------------------- downloads
def hf_resolve(url_or_id: str):
    s = (url_or_id or "").strip()
    if s.startswith("http://") or s.startswith("https://"):
        fn = urllib.parse.unquote(Path(urllib.parse.urlparse(s).path).name) or "model.gguf"
        return s, fn
    if ":" in s:  # user/repo:arquivo.gguf
        repo, fn = s.split(":", 1)
    elif "/" in s and s.count("/") >= 2:  # user/repo/sub/arquivo.gguf
        repo, fn = "/".join(s.split("/")[:2]), "/".join(s.split("/")[2:])
    else:
        raise ValueError("Formato inválido. Use URL https://huggingface.co/.../resolve/main/x.gguf ou user/repo:arquivo.gguf")
    url = f"https://huggingface.co/{repo}/resolve/main/{urllib.parse.quote(fn)}"
    return url, Path(fn).name


def start_download(url_or_id: str, filename: str | None = None) -> str:
    url, fn0 = hf_resolve(url_or_id)
    fn = re.sub(r"[^\w.\-]+", "_", filename or fn0)
    if not fn.lower().endswith(".gguf"):
        fn += ".gguf"
    did = uuid.uuid4().hex[:8]
    dest = MODEL_DIR / fn
    STATE["downloads"][did] = {"id": did, "state": "downloading", "filename": fn, "path": str(dest),
                               "received": 0, "total": 0, "error": ""}
    def run():
        try:
            MODEL_DIR.mkdir(parents=True, exist_ok=True)
            req = urllib.request.Request(url, headers={"User-Agent": "ColabAIStudio/2.0"})
            with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
                total = int(r.headers.get("Content-Length") or 0)
                STATE["downloads"][did]["total"] = total
                while True:
                    chunk = r.read(1024 * 256)
                    if not chunk:
                        break
                    f.write(chunk)
                    STATE["downloads"][did]["received"] += len(chunk)
            STATE["downloads"][did]["state"] = "done"
        except Exception as e:  # noqa: BLE001
            STATE["downloads"][did].update(state="error", error=str(e))
    threading.Thread(target=run, daemon=True).start()
    return did


# ------------------------------------------------------------------ model
def ensure_model(path: str | None, settings: dict | None):
    with STATE["lock"]:
        if STATE["model"] is not None and (not path or STATE["model_path"] == path):
            return STATE["model"], STATE["settings"]
        if path is None:
            if STATE["model"] is None:
                raise RuntimeError("Nenhum modelo local carregado. Importe/carregue um GGUF.")
            return STATE["model"], STATE["settings"]
        rec = opt.recommend(path, (settings or {}).get("profile", "auto"), settings or {})
        if gpu_info() and not (settings or {}).get("n_gpu_layers") :
            rec["n_gpu_layers"] = 999  # Colab com GPU: tudo na GPU = TPS máximo
            rec["notes"].append("GPU detectada: todas as camadas movidas p/ GPU (n_gpu_layers=999).")
        if STATE["model"] is not None:
            STATE["model"] = None
            gc.collect()
        STATE["model"] = opt.load_llama_cpp(path, rec)
        STATE["model_path"] = str(path)
        STATE["settings"] = rec
        return STATE["model"], rec


def unload_model():
    with STATE["lock"]:
        STATE["model"] = None
        STATE["model_path"] = None
        STATE["settings"] = None
    gc.collect()


# ------------------------------------------------------------------- tools
DANGEROUS = re.compile(r"\brm\s+(-[^\s]*f|--force)[^\n]*\s/(?:\s|$)|mkfs|dd\s+if=|:\(\)\s*\{|shutdown|reboot|poweroff|chmod\s+-R\s+777\s+/|>\s*/dev/(sd|nvme|hd)", re.I)


def safe_path(p: str) -> Path:
    rp = Path(os.path.expanduser(str(p))).resolve()
    for root in ALLOWED_FILE_ROOTS:
        try:
            rp.relative_to(Path(root).resolve())
            return rp
        except Exception:
            continue
    raise ValueError(f"Caminho fora das áreas permitidas: {p}")


def web_search(query: str, count: int = 6):
    q = urllib.parse.quote_plus(query)
    url = f"https://html.duckduckgo.com/html/?q={q}"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 ColabAIStudio"})
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    results = []
    for m in re.finditer(r'class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', raw, re.S):
        href, title = html.unescape(m.group(1)), re.sub(r"<[^>]+>", "", m.group(2)).strip()
        if "duckduckgo.com/l/" in href:
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(href).query)
            href = qs.get("uddg", [href])[0]
        results.append({"title": html.unescape(title), "url": href, "snippet": ""})
        if len(results) >= count * 2:
            break
    snips = re.findall(r'class="result__snippet"[^>]*>(.*?)</a>', raw, re.S)
    for i, s in enumerate(snips):
        if i < len(results):
            results[i]["snippet"] = html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
    return {"query": query, "results": results[:count]}


def fetch_url(url: str, max_chars: int = 9000):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 ColabAIStudio"})
    with urllib.request.urlopen(req, timeout=25) as r:
        ctype = r.headers.get("Content-Type", "")
        raw = r.read(512 * 1024).decode("utf-8", "ignore")
    if "html" in ctype or "<html" in raw[:500].lower():
        raw = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", raw)
        raw = re.sub(r"<[^>]+>", " ", raw)
    text = html.unescape(re.sub(r"\s+", " ", raw)).strip()
    return {"url": url, "text": text[:max_chars], "truncated": len(text) > max_chars}


def run_command(cmd: str, timeout: int = 30, cwd: str | None = None, confirm: bool = False):
    if DANGEROUS.search(cmd or "") and not confirm:
        raise RuntimeError("Comando perigoso bloqueado. Confirme explicitamente para executar.")
    p = subprocess.run(cmd, shell=True, capture_output=True, text=True,
                       timeout=min(int(timeout or 30), 180),
                       cwd=str(safe_path(cwd)) if cwd else str(WORKSPACE))
    return {"command": cmd, "exit_code": p.returncode,
            "stdout": (p.stdout or "")[:12000], "stderr": (p.stderr or "")[:4000]}


def benchmark(max_tokens: int = 48):
    if STATE["model"] is None:
        raise RuntimeError("Carregue um modelo local antes do benchmark.")
    model = STATE["model"]
    t0 = time.time()
    first = None
    n = 0
    for chunk in model.create_completion("Conte de 1 a 40, um número por linha, sem parar:",
                                         max_tokens=int(max_tokens), temperature=0.0, stream=True):
        if first is None:
            first = time.time()
        n += 1
    total = time.time() - t0
    decode_t = max(total - (first - t0 if first else 0), 0.001)
    return {"tokens_approx": n, "seconds_total": round(total, 2),
            "ttft_seconds": round((first - t0) if first else total, 3),
            "tokens_per_second": round(n / decode_t, 1) if n else 0,
            "model": STATE["model_path"], "settings": STATE["settings"]}


def execute_tool(tool: str, args: dict):
    args = args or {}
    if tool == "run_command" or tool == "exec_command":
        return run_command(str(args.get("command", "")), int(args.get("timeout", 30)),
                           args.get("cwd"), bool(args.get("confirm", False)))
    if tool == "web_search":
        return web_search(str(args.get("query", "")), int(args.get("count", 6)))
    if tool == "fetch_url":
        return fetch_url(str(args.get("url", "")))
    if tool == "http_get":
        return fetch_url(str(args.get("url", "")))
    if tool == "read_file":
        p = safe_path(str(args.get("path", "")))
        return {"path": str(p), "content": p.read_text(errors="ignore")[:20000]}
    if tool == "write_file":
        p = safe_path(str(args.get("path", "")))
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(str(args.get("content", "")), encoding="utf-8")
        return {"path": str(p), "bytes": p.stat().st_size}
    if tool == "list_files":
        p = safe_path(str(args.get("path") or WORKSPACE))
        items = [{"name": x.name, "type": "dir" if x.is_dir() else "file",
                  "size": x.stat().st_size if x.is_file() else None} for x in sorted(p.iterdir())]
        return {"path": str(p), "items": items[:200]}
    if tool == "system_info":
        return system_info()
    if tool == "download_gguf":
        did = start_download(str(args.get("url") or args.get("hf_id") or args.get("id", "")), args.get("filename"))
        return {"download_id": did, "status": STATE["downloads"][did]}
    if tool == "list_local_models":
        return {"models": list_gguf()}
    if tool == "load_model":
        _m, rec = ensure_model(str(args.get("path", "")), args.get("settings") or {})
        return {"ok": True, "settings": rec}
    if tool == "unload_model":
        unload_model()
        return {"ok": True}
    if tool == "benchmark_model":
        return benchmark(int(args.get("max_tokens", 48)))
    if tool == "get_download_status":
        return STATE["downloads"].get(str(args.get("id", "")), {"error": "download não encontrado"})
    raise ValueError(f"Ferramenta desconhecida: {tool}")


# ---------------------------------------------------------------- HTTP layer
def provider_headers(base: str, key: str, proto: str):
    h = {"Content-Type": "application/json", "Accept": "application/json"}
    if key:
        if "anthropic.com" in base or proto == "anthropic":
            h["x-api-key"] = key
            h["anthropic-version"] = "2023-06-01"
        else:
            h["Authorization"] = f"Bearer {key}"
    if "openrouter" in base:
        h["HTTP-Referer"] = "https://colab-ai-studio"
        h["X-Title"] = "Colab AI Studio"
    return h


def join_base(base: str, path: str):
    return base.rstrip("/") + (path if path.startswith("/") else "/" + path)


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *a):  # silencioso (não vaza chaves em log)
        pass

    # ---- helpers
    def send_json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        n = int(self.headers.get("Content-Length") or 0)
        if not n:
            return {}
        return json.loads(self.rfile.read(n).decode("utf-8", "ignore") or "{}")

    def sse_open(self, req_id):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Connection", "close")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self._req_id = req_id
        STATE["cancel"][req_id] = False

    def sse(self, payload):
        try:
            self.wfile.write(f"data: {json.dumps(payload, ensure_ascii=False)}\n\n".encode())
            self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            STATE["cancel"][self._req_id] = True

    def cancelled(self):
        return STATE["cancel"].get(getattr(self, "_req_id", ""), False)

    # ---- rotas
    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type,Authorization")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        path, qs = u.path, urllib.parse.parse_qs(u.query)
        try:
            if path == "/api/health":
                return self.send_json({"ok": True, "service": "colab-ai-studio"})
            if path == "/api/system":
                return self.send_json(system_info())
            if path == "/api/models":
                return self.send_json({"models": list_gguf(), "model_dir": str(MODEL_DIR)})
            if path == "/api/models/status":
                return self.send_json({"loaded": STATE["model_path"], "settings": STATE["settings"]})
            if path == "/api/models/download/status":
                did = (qs.get("id") or [""])[0]
                return self.send_json(STATE["downloads"].get(did, {"error": "não encontrado"}))
            # estáticos da UI
            name = "index.html" if path in ("/", "") else Path(path).name
            f = WEB_DIR / name
            if f.is_file() and f.parent == WEB_DIR:
                data = f.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type",
                                   "text/html; charset=utf-8" if name.endswith(".html") else
                                   "text/javascript; charset=utf-8" if name.endswith(".js") else "application/octet-stream")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
            return self.send_json({"error": "não encontrado"}, 404)
        except Exception as e:  # noqa: BLE001
            return self.send_json({"error": str(e)}, 500)

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        try:
            if path == "/api/models/upload":
                return self.handle_upload()
            body = self.read_json()
            if path == "/api/chat":
                return self.handle_chat(body)
            if path == "/api/tools/execute":
                return self.send_json({"ok": True, "tool": body.get("tool"),
                                       "result": execute_tool(str(body.get("tool", "")), body.get("args") or {})})
            if path == "/api/models/load":
                _m, rec = ensure_model(str(body.get("path", "")), body.get("settings") or {})
                return self.send_json({"ok": True, "settings": rec})
            if path == "/api/models/unload":
                unload_model()
                return self.send_json({"ok": True})
            if path == "/api/models/download":
                did = start_download(str(body.get("url") or body.get("hf_id") or body.get("id", "")), body.get("filename"))
                return self.send_json({"ok": True, "download_id": did, "status": STATE["downloads"][did]})
            if path == "/api/models/delete":
                p = safe_path(str(body.get("path", "")))
                if STATE["model_path"] == str(p):
                    unload_model()
                p.unlink(missing_ok=True)
                return self.send_json({"ok": True})
            if path == "/api/providers/test":
                return self.send_json(self.provider_models(body, test_only=True))
            if path == "/api/providers/models":
                return self.send_json(self.provider_models(body))
            if path == "/api/chat/cancel":
                STATE["cancel"][str(body.get("id", ""))] = True
                return self.send_json({"ok": True})
            return self.send_json({"error": "rota não encontrada"}, 404)
        except Exception as e:  # noqa: BLE001
            return self.send_json({"error": str(e)}, 500)

    def handle_upload(self):
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        fn = re.sub(r"[^\w.\-]+", "_", (qs.get("filename") or ["model.gguf"])[0])
        if not fn.lower().endswith(".gguf"):
            fn += ".gguf"
        MODEL_DIR.mkdir(parents=True, exist_ok=True)
        dest = MODEL_DIR / fn
        left = int(self.headers.get("Content-Length") or 0)
        with open(dest, "wb") as f:
            while left > 0:
                chunk = self.rfile.read(min(1024 * 256, left))
                if not chunk:
                    break
                f.write(chunk)
                left -= len(chunk)
        return self.send_json({"ok": True, "path": str(dest), "filename": fn,
                               "size": dest.stat().st_size, "quant": opt.parse_quant(dest)})

    def provider_models(self, body, test_only=False):
        base = str(body.get("base", "")).rstrip("/")
        if not base:
            return {"ok": False, "error": "URL base vazia"}
        t0 = time.time()
        req = urllib.request.Request(join_base(base, "/models"),
                                     headers=provider_headers(base, str(body.get("key", "")), str(body.get("proto", "openai"))))
        with urllib.request.urlopen(req, timeout=25) as r:
            data = json.loads(r.read().decode("utf-8", "ignore") or "{}")
        ids = [m.get("id") for m in data.get("data", []) if isinstance(m, dict) and m.get("id")]
        if "models" in data and isinstance(data["models"], list):  # formatos alternativos
            ids = [m.get("name") or m.get("id") for m in data["models"] if isinstance(m, dict)]
        return {"ok": True, "ms": round((time.time() - t0) * 1000), "count": len(ids),
                "models": [] if test_only else ids[:500]}

    def handle_chat(self, body):
        req_id = str(body.get("id") or uuid.uuid4().hex[:8])
        messages = body.get("messages") or []
        mode = str(body.get("mode", "local"))
        self.sse_open(req_id)
        try:
            if mode == "provider":
                self.chat_provider(body, messages)
            else:
                t0 = time.time()
                model, _rec = ensure_model((body.get("local") or {}).get("path"), body.get("local") or {})
                first = None
                full, ntok = [], 0
                for chunk in model.create_chat_completion(
                        messages, max_tokens=int(body.get("max_tokens", 512)),
                        temperature=float(body.get("temperature", 0.7)),
                        top_p=float(body.get("top_p", 0.9)), stream=True):
                    if self.cancelled():
                        break
                    delta = ""
                    try:
                        delta = chunk["choices"][0]["delta"].get("content") or ""
                    except Exception:
                        delta = str(chunk.get("choices", [{}])[0].get("text", "") or "")
                    if delta:
                        if first is None:
                            first = time.time()
                        ntok += 1
                        full.append(delta)
                        self.sse({"id": req_id, "kind": "token", "content": delta})
                total = max(time.time() - t0, 0.001)
                decode = max(total - ((first - t0) if first else 0), 0.001)
                self.sse({"id": req_id, "kind": "done", "content": "".join(full),
                          "stats": {"tokens_approx": ntok, "seconds": round(total, 2),
                                    "ttft": round((first - t0) if first else total, 3),
                                    "tps": round(ntok / decode, 1) if ntok else 0,
                                    "model": STATE["model_path"]}})
            return
        except Exception as e:  # noqa: BLE001
            self.sse({"id": req_id, "kind": "error", "error": str(e)})
        finally:
            STATE["cancel"].pop(req_id, None)

    def chat_provider(self, body, messages):
        prov = body.get("provider") or {}
        base = str(prov.get("base", "")).rstrip("/")
        if not base:
            raise RuntimeError("Provedor sem URL base. Configure na tela Provedores.")
        payload = {"model": prov.get("model") or body.get("model") or "gpt-4o-mini",
                   "messages": messages, "stream": True,
                   "temperature": float(body.get("temperature", 0.7)),
                   "top_p": float(body.get("top_p", 0.9)),
                   "max_tokens": int(body.get("max_tokens", 1024))}
        if body.get("tools"):
            payload["tools"] = body["tools"]
            payload["tool_choice"] = "auto"
        req = urllib.request.Request(join_base(base, "/chat/completions"),
                                     data=json.dumps(payload).encode(),
                                     headers=provider_headers(base, str(prov.get("key", "")), str(prov.get("proto", "openai"))),
                                     method="POST")
        t0, first, ntok, full = time.time(), None, 0, []
        tool_calls = {}
        with urllib.request.urlopen(req, timeout=180) as r:
            for raw_line in r:
                if self.cancelled():
                    break
                line = raw_line.decode("utf-8", "ignore").strip()
                if not line.startswith("data:"):
                    continue
                data = line[5:].strip()
                if data == "[DONE]":
                    break
                try:
                    obj = json.loads(data)
                except Exception:
                    continue
                for ch in obj.get("choices", []) or []:
                    delta = ch.get("delta") or {}
                    txt = delta.get("content") or ""
                    if txt:
                        if first is None:
                            first = time.time()
                        ntok += 1
                        full.append(txt)
                        self.sse({"id": self._req_id, "kind": "token", "content": txt})
                    for tc in delta.get("tool_calls") or []:
                        idx = tc.get("index", 0)
                        cur = tool_calls.setdefault(idx, {"id": "", "type": "function",
                                                          "function": {"name": "", "arguments": ""}})
                        if tc.get("id"):
                            cur["id"] = tc["id"]
                        fn = tc.get("function") or {}
                        cur["function"]["name"] += fn.get("name") or ""
                        cur["function"]["arguments"] += fn.get("arguments") or ""
        total = max(time.time() - t0, 0.001)
        decode = max(total - ((first - t0) if first else 0), 0.001)
        done = {"id": self._req_id, "kind": "done", "content": "".join(full),
                "stats": {"tokens_approx": ntok, "seconds": round(total, 2),
                          "ttft": round((first - t0) if first else total, 3),
                          "tps": round(ntok / decode, 1) if ntok else 0,
                          "model": payload["model"], "provider": base}}
        if tool_calls:
            done["tool_calls"] = [tool_calls[k] for k in sorted(tool_calls)]
        self.sse(done)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    ap.add_argument("--port", type=int, default=int(os.environ.get("PORT", "7860")))
    a = ap.parse_args()
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer((a.host, a.port), Handler)
    print(f"Colab AI Studio em http://{a.host}:{a.port}  (workspace={WORKSPACE})", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
