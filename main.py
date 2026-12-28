"""Colab AI Studio — app Android (Kivy WebView + UI Material 3 Expressive).

Ponte JS <-> Python via kivy://message (compatível com a v1) estendida com:
streaming com id de requisição, chat em provedor OpenAI-compatível, execução
de comandos (allowlist), busca web, download de GGUF (Hugging Face),
benchmark de TPS e otimização automática de RAM via ai_optimizer.py.
"""
import gc
import html
import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from kivy.app import App
from kivy.clock import Clock
from kivy.logger import Logger
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.webview import WebView

try:
    import ai_optimizer as opt
except Exception:  # pragma: no cover
    opt = None

try:
    import pylolm
    HAS_PYLOLM = True
except Exception as e:
    HAS_PYLOLM = False
    Logger.warning(f"pylolm indisponível: {e}")

if HAS_PYLOLM:
    lib_dir = Path(__file__).parent / "pylolm_libs"
    if lib_dir.exists():
        os.environ["PYLOLM_LIB_DIR"] = str(lib_dir)

ALLOWED_CMDS = ("ls", "cat", "echo", "pwd", "whoami", "uname", "df", "free", "ps",
                "id", "date", "uptime", "ip", "ifconfig", "ping", "curl", "wget",
                "env", "printenv", "du", "head", "tail", "grep", "find", "wc")
DANGEROUS = re.compile(r"\brm\b|\bmv\b|\bdd\b|mkfs|shutdown|reboot|:?\(\)\s*\{|>\s*/dev/", re.I)


def _scan_gguf():
    dirs = [Path(__file__).parent, Path("/sdcard/Download"), Path("/storage/emulated/0/Download")]
    found, seen = [], set()
    for d in dirs:
        try:
            if not d.exists():
                continue
            for p in sorted(d.glob("*.gguf")):
                if str(p) not in seen:
                    seen.add(str(p))
                    sz = p.stat().st_size
                    found.append({"name": p.name, "path": str(p), "size": sz,
                                  "size_gb": round(sz / 1024 ** 3, 3),
                                  "quant": opt.parse_quant(p) if opt else ""})
        except Exception:
            continue
    return found


def _web_search(query, count=6):
    q = urllib.parse.quote_plus(query)
    req = urllib.request.Request(f"https://html.duckduckgo.com/html/?q={q}",
                                 headers={"User-Agent": "Mozilla/5.0 ColabAIStudio"})
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    out = []
    for m in re.finditer(r'class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', raw, re.S):
        href = html.unescape(m.group(1))
        if "duckduckgo.com/l/" in href:
            href = urllib.parse.parse_qs(urllib.parse.urlparse(href).query).get("uddg", [href])[0]
        out.append({"title": html.unescape(re.sub(r"<[^>]+>", "", m.group(2))).strip(),
                    "url": href, "snippet": ""})
        if len(out) >= count * 2:
            break
    for i, s in enumerate(re.findall(r'class="result__snippet"[^>]*>(.*?)</a>', raw, re.S)):
        if i < len(out):
            out[i]["snippet"] = html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
    return {"query": query, "results": out[:count]}


def _fetch_url(url, max_chars=9000):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 ColabAIStudio"})
    with urllib.request.urlopen(req, timeout=25) as r:
        ctype = r.headers.get("Content-Type", "")
        raw = r.read(512 * 1024).decode("utf-8", "ignore")
    if "html" in ctype or "<html" in raw[:500].lower():
        raw = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", raw)
        raw = re.sub(r"<[^>]+>", " ", raw)
    text = html.unescape(re.sub(r"\s+", " ", raw)).strip()
    return {"url": url, "text": text[:max_chars], "truncated": len(text) > max_chars}


def _hf_resolve(s):
    s = (s or "").strip()
    if s.startswith(("http://", "https://")):
        return s, Path(urllib.parse.urlparse(s).path).name or "model.gguf"
    if ":" in s:
        repo, fn = s.split(":", 1)
    elif s.count("/") >= 2:
        repo, fn = "/".join(s.split("/")[:2]), "/".join(s.split("/")[2:])
    else:
        raise ValueError("Use URL do Hugging Face ou user/repo:arquivo.gguf")
    return f"https://huggingface.co/{repo}/resolve/main/{urllib.parse.quote(fn)}", Path(fn).name


class AIStudio(App):
    def build(self):
        root = BoxLayout(orientation="vertical")
        html_path = Path(__file__).parent / "assets" / "web" / "index.html"
        self.webview = WebView(url=html_path.as_uri(), enable_javascript=True,
                               enable_dom_storage=True, enable_file_access=True)
        root.add_widget(self.webview)
        self.webview.bind(on_url_change=self._on_url_change)
        self.model = None
        self.model_path = None
        self.model_settings = None
        self._cancel = {}
        self._pending = []
        self._js_ready = False
        self._downloads = {}
        self._auto_load_model()
        return root

    # ---------------------------------------------------------------- bridge
    def _settings_file(self):
        try:
            d = Path(self.user_data_dir)
        except Exception:
            d = Path(__file__).parent
        d.mkdir(parents=True, exist_ok=True)
        return d / "cas_settings.json"

    def _reply(self, payload):
        if not self._js_ready:
            self._pending.append(payload)
            return
        js = f"window.__nativeReply && window.__nativeReply({json.dumps(payload)})"
        Clock.schedule_once(lambda dt: self.webview.evaluate_javascript(js))

    def _flush_pending(self):
        pend, self._pending = self._pending, []
        for p in pend:
            self._reply(p)

    def _on_url_change(self, instance, url):
        if url.startswith("kivy://"):
            p = urllib.parse.urlparse(url)
            if p.netloc == "message":
                try:
                    data = json.loads(urllib.parse.unquote(urllib.parse.parse_qs(p.query).get("data", ["{}"])[0]))
                    self._handle(data)
                except Exception as e:
                    Logger.warning(f"bridge: {e}")

    def _handle(self, data):
        action = data.get("action")
        t = lambda fn, *a: threading.Thread(target=fn, args=a, daemon=True).start()  # noqa: E731
        if action == "ping":
            self._js_ready = True
            self._reply({"kind": "ready", "hasLocal": HAS_PYLOLM,
                         "model": self.model_path, "ok": bool(self.model_path)})
            self._flush_pending()
        elif action == "chat":
            t(self._chat, data)
        elif action == "chat_cancel":
            self._cancel[str(data.get("id", ""))] = True
        elif action == "pick_model":
            self._pick_model()
        elif action == "load_model":
            t(self._load_model_from, data)
        elif action == "unload_model":
            t(self._unload)
        elif action == "list_local_models":
            t(lambda d: self._reply({"id": d.get("id"), "kind": "models", "models": _scan_gguf()}), data)
        elif action == "benchmark":
            t(self._benchmark, data)
        elif action == "exec":
            t(self._exec_compat, data)
        elif action == "tool_execute":
            t(self._tool_execute, data)
        elif action == "web_search":
            t(lambda d: self._tool_reply(d, "web_search", lambda: _web_search(d.get("query", ""), int(d.get("count", 6)))), data)
        elif action == "download_gguf":
            t(self._download, data)
        elif action == "download_status":
            t(lambda d: self._reply({"id": d.get("id"), "kind": "download_status",
                                     "status": self._downloads.get(str(d.get("download_id", "")), {"error": "não encontrado"})}), data)
        elif action in ("provider_test", "provider_models"):
            t(self._provider_models, data)
        elif action == "system_info":
            t(self._system_info, data)
        elif action == "save_settings":
            t(self._save_settings, data)
        elif action == "get_settings":
            t(self._get_settings, data)

    # --------------------------------------------------------------- settings
    def _save_settings(self, data):
        try:
            self._settings_file().write_text(json.dumps(data.get("settings") or {}, ensure_ascii=False), encoding="utf-8")
            self._reply({"id": data.get("id"), "kind": "saved", "ok": True})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "error", "error": str(e)})

    def _get_settings(self, data):
        try:
            txt = self._settings_file().read_text(encoding="utf-8")
            self._reply({"id": data.get("id"), "kind": "settings", "settings": json.loads(txt or "{}")})
        except Exception:
            self._reply({"id": data.get("id"), "kind": "settings", "settings": {}})

    # ------------------------------------------------------------------ model
    def _auto_load_model(self):
        if not HAS_PYLOLM or not opt:
            return
        for m in _scan_gguf():
            threading.Thread(target=self._load_model, args=(m["path"], None, None), daemon=True).start()
            return

    def _load_model(self, path, profile, settings, req_id=None):
        try:
            s = dict(settings or {})
            rec = opt.recommend(path, profile or s.get("profile", "auto"), s) if opt else {}
            kwargs = {"model_path": str(path)}
            for k in ("n_ctx", "n_threads", "n_batch"):
                if rec.get(k):
                    kwargs[k] = rec[k]
            if rec.get("use_mmap"):
                kwargs["use_mmap"] = True
            try:
                import inspect
                params = inspect.signature(pylolm.Llama.__init__).parameters
                if not any(p.kind == inspect.Parameter.VAR_KEYWORD for p in params.values()):
                    kwargs = {k: v for k, v in kwargs.items() if k in params or k == "model_path"}
            except Exception:
                pass
            old = self.model
            self.model = None
            if old is not None:
                gc.collect()
            self.model = pylolm.Llama(**kwargs)
            self.model_path = str(path)
            self.model_settings = rec
            self._reply({"id": req_id, "kind": "loaded", "ok": True, "model": str(path),
                         "path": str(path), "settings": rec})
            return rec
        except Exception as e:
            self._reply({"id": req_id, "kind": "error", "error": f"Falha ao carregar modelo: {e}"})
            return None

    def _load_model_from(self, data):
        path = str(data.get("path") or "")
        if not HAS_PYLOLM:
            return self._reply({"id": data.get("id"), "kind": "error", "error": "pylolm indisponível neste APK"})
        self._cancel[str(data.get("id", ""))] = False
        self._load_model(path, data.get("profile"), data.get("settings") or {}, data.get("id"))

    def _unload(self, data=None):
        self.model = None
        self.model_path = None
        self.model_settings = None
        gc.collect()
        self._reply({"id": (data or {}).get("id"), "kind": "unloaded", "ok": True})

    def _ensure_local(self, data):
        if self.model is not None:
            return True
        path = (data.get("local") or {}).get("path")
        if path and HAS_PYLOLM:
            rec = self._load_model(path, (data.get("local") or {}).get("profile"),
                                   data.get("local") or {}, data.get("id"))
            return rec is not None
        return False

    # ------------------------------------------------------------------- chat
    def _chat(self, data):
        req_id = str(data.get("id") or "chat")
        self._cancel[req_id] = False
        try:
            if data.get("mode") == "provider":
                self._chat_provider(data, req_id)
            else:
                self._chat_local(data, req_id)
        except Exception as e:
            self._reply({"id": req_id, "kind": "error", "error": str(e)})
        finally:
            self._cancel.pop(req_id, None)

    def _chat_local(self, data, req_id):
        if not self._ensure_local(data):
            self._reply({"id": req_id, "kind": "error",
                         "error": "Nenhum modelo local carregado. Importe um GGUF na aba Modelos."})
            return
        msgs = data.get("messages") or []
        max_tok = int(data.get("max_tokens") or 512)
        temp = float(data.get("temperature") or 0.7)
        t0 = time.time()
        first, ntok, full = None, 0, []
        done_tokens = False
        try:  # streaming (llama-cpp/pylolm recentes)
            stream = self.model.create_chat_completion(msgs, max_tokens=max_tok, temperature=temp, stream=True)
            for chunk in stream:
                if self._cancel.get(req_id):
                    break
                delta = ""
                try:
                    delta = chunk["choices"][0]["delta"].get("content") or ""
                except Exception:
                    try:
                        delta = chunk["choices"][0]["message"].get("content") or ""
                    except Exception:
                        delta = ""
                if delta:
                    if first is None:
                        first = time.time()
                    ntok += 1
                    full.append(delta)
                    self._reply({"id": req_id, "kind": "token", "content": delta})
                done_tokens = True
        except TypeError:
            done_tokens = False
        if not done_tokens and not full:  # fallback não-streaming (API antiga)
            out = self.model.create_chat_completion(msgs, max_tokens=max_tok, temperature=temp)
            text = out["choices"][0]["message"]["content"]
            full = [text]
            ntok = max(1, len(text) // 4)
            first = time.time()
            self._reply({"id": req_id, "kind": "token", "content": text})
        total = max(time.time() - t0, 0.001)
        decode = max(total - ((first - t0) if first else 0), 0.001)
        self._reply({"id": req_id, "kind": "done", "content": "".join(full),
                     "stats": {"tokens_approx": ntok, "seconds": round(total, 2),
                               "ttft": round((first - t0) if first else total, 3),
                               "tps": round(ntok / decode, 1) if ntok else 0,
                               "model": self.model_path}})

    def _chat_provider(self, data, req_id):
        prov = data.get("provider") or {}
        base = str(prov.get("base", "")).rstrip("/")
        if not base:
            self._reply({"id": req_id, "kind": "error", "error": "Provedor sem URL base configurada."})
            return
        payload = {"model": prov.get("model") or "gpt-4o-mini", "messages": data.get("messages") or [],
                   "stream": True, "temperature": float(data.get("temperature") or 0.7),
                   "top_p": float(data.get("top_p") or 0.9), "max_tokens": int(data.get("max_tokens") or 1024)}
        if data.get("tools"):
            payload["tools"] = data["tools"]
            payload["tool_choice"] = "auto"
        headers = {"Content-Type": "application/json"}
        key = str(prov.get("key") or "")
        if key:
            if "anthropic.com" in base or prov.get("proto") == "anthropic":
                headers.update({"x-api-key": key, "anthropic-version": "2023-06-01"})
            else:
                headers["Authorization"] = f"Bearer {key}"
        req = urllib.request.Request(base + "/chat/completions", data=json.dumps(payload).encode(),
                                     headers=headers, method="POST")
        t0, first, ntok, full, tool_calls = time.time(), None, 0, [], {}
        with urllib.request.urlopen(req, timeout=180) as r:
            for raw in r:
                if self._cancel.get(req_id):
                    break
                line = raw.decode("utf-8", "ignore").strip()
                if not line.startswith("data:"):
                    continue
                chunk_data = line[5:].strip()
                if chunk_data == "[DONE]":
                    break
                try:
                    obj = json.loads(chunk_data)
                except Exception:
                    continue
                for ch in obj.get("choices") or []:
                    delta = ch.get("delta") or {}
                    txt = delta.get("content") or ""
                    if txt:
                        if first is None:
                            first = time.time()
                        ntok += 1
                        full.append(txt)
                        self._reply({"id": req_id, "kind": "token", "content": txt})
                    for tc in delta.get("tool_calls") or []:
                        cur = tool_calls.setdefault(tc.get("index", 0),
                                                    {"id": "", "type": "function", "function": {"name": "", "arguments": ""}})
                        cur["id"] = tc.get("id") or cur["id"]
                        fn = tc.get("function") or {}
                        cur["function"]["name"] += fn.get("name") or ""
                        cur["function"]["arguments"] += fn.get("arguments") or ""
        total = max(time.time() - t0, 0.001)
        decode = max(total - ((first - t0) if first else 0), 0.001)
        done = {"id": req_id, "kind": "done", "content": "".join(full),
                "stats": {"tokens_approx": ntok, "seconds": round(total, 2),
                          "ttft": round((first - t0) if first else total, 3),
                          "tps": round(ntok / decode, 1) if ntok else 0, "model": payload["model"]}}
        if tool_calls:
            done["tool_calls"] = [tool_calls[k] for k in sorted(tool_calls)]
        self._reply(done)

    # ------------------------------------------------------------------- tools
    def _run_cmd(self, cmd, timeout=10, confirm=False):
        import subprocess
        cmd = (cmd or "").strip()
        if not cmd:
            raise ValueError("Comando vazio")
        if DANGEROUS.search(cmd) and not confirm:
            raise RuntimeError("Comando perigoso bloqueado (alteração/exclusão). Confirme para executar.")
        if not any(cmd.startswith(a) for a in ALLOWED_CMDS):
            raise RuntimeError("Comando fora da lista permitida no APK. Permitidos: " + ", ".join(ALLOWED_CMDS))
        p = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=min(int(timeout or 10), 60))
        return {"command": cmd, "exit_code": p.returncode,
                "stdout": (p.stdout or "")[:12000], "stderr": (p.stderr or "")[:4000]}

    def _exec_compat(self, data):
        try:
            r = self._run_cmd(data.get("command", ""), data.get("timeout", 10), bool(data.get("confirm")))
            self._reply({"id": data.get("id"), "stdout": r["stdout"], "stderr": r["stderr"], "code": r["exit_code"]})
        except Exception as e:
            self._reply({"id": data.get("id"), "error": str(e)})

    def _tool_reply(self, data, tool, fn):
        try:
            self._reply({"id": data.get("id"), "kind": "tool_result", "tool": tool, "result": fn()})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "tool_error", "tool": tool, "error": str(e)})

    def _tool_execute(self, data):
        tool = str(data.get("tool") or "")
        args = data.get("args") or {}
        def run():
            if tool in ("run_command", "exec_command"):
                return self._run_cmd(str(args.get("command", "")), int(args.get("timeout", 15)), bool(args.get("confirm")))
            if tool == "web_search":
                return _web_search(str(args.get("query", "")), int(args.get("count", 6)))
            if tool in ("fetch_url", "http_get"):
                return _fetch_url(str(args.get("url", "")))
            if tool == "system_info":
                return self._system_dict()
            if tool == "list_local_models":
                return {"models": _scan_gguf()}
            if tool == "benchmark_model":
                return self._benchmark_dict(int(args.get("max_tokens", 48)))
            if tool == "load_model":
                rec = self._load_model(str(args.get("path", "")), None, args.get("settings") or {}, data.get("id"))
                return {"ok": bool(rec), "settings": rec}
            if tool == "unload_model":
                self.model = self.model_path = None
                gc.collect()
                return {"ok": True}
            if tool == "download_gguf":
                return self._start_download(str(args.get("url") or args.get("hf_id") or args.get("id", "")), args.get("filename"), data.get("id"))
            if tool == "read_file":
                p = Path(str(args.get("path", "")))
                return {"path": str(p), "content": p.read_text(errors="ignore")[:20000]}
            if tool == "list_files":
                p = Path(str(args.get("path") or "/sdcard/Download"))
                return {"path": str(p), "items": [{"name": x.name, "type": "dir" if x.is_dir() else "file"} for x in sorted(p.iterdir())][:200]}
            raise ValueError(f"Ferramenta desconhecida: {tool}")
        self._tool_reply(data, tool, run)

    def _benchmark_dict(self, max_tokens=48):
        if self.model is None:
            raise RuntimeError("Carregue um modelo local antes do benchmark.")
        t0, first, n = time.time(), None, 0
        try:
            stream = self.model.create_chat_completion(
                [{"role": "user", "content": "Conte de 1 a 40, um número por linha, sem parar:"}],
                max_tokens=max_tokens, temperature=0.0, stream=True)
            for _chunk in stream:
                if first is None:
                    first = time.time()
                n += 1
        except TypeError:
            out = self.model.create_chat_completion(
                [{"role": "user", "content": "Conte de 1 a 40:"}], max_tokens=max_tokens, temperature=0.0)
            n = max(1, len(out["choices"][0]["message"]["content"]) // 4)
            first = time.time()
        total = time.time() - t0
        decode = max(total - ((first - t0) if first else 0), 0.001)
        return {"tokens_approx": n, "seconds_total": round(total, 2),
                "ttft_seconds": round((first - t0) if first else total, 3),
                "tokens_per_second": round(n / decode, 1), "model": self.model_path,
                "settings": self.model_settings}

    def _benchmark(self, data):
        try:
            self._reply({"id": data.get("id"), "kind": "benchmark", "result": self._benchmark_dict(int(data.get("max_tokens") or 48))})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "error", "error": str(e)})

    # ------------------------------------------------------- providers / system
    def _provider_models(self, data):
        base = str(data.get("base", "")).rstrip("/")
        t0 = time.time()
        try:
            headers = {"Accept": "application/json"}
            key = str(data.get("key") or "")
            if key:
                if "anthropic.com" in base or data.get("proto") == "anthropic":
                    headers.update({"x-api-key": key, "anthropic-version": "2023-06-01"})
                else:
                    headers["Authorization"] = f"Bearer {key}"
            req = urllib.request.Request(base + "/models", headers=headers)
            with urllib.request.urlopen(req, timeout=25) as r:
                payload = json.loads(r.read().decode("utf-8", "ignore") or "{}")
            ids = [m.get("id") for m in payload.get("data", []) if isinstance(m, dict) and m.get("id")]
            self._reply({"id": data.get("id"), "kind": "provider_models", "ok": True,
                         "ms": round((time.time() - t0) * 1000), "count": len(ids), "models": ids[:500]})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "provider_models", "ok": False, "error": str(e)})

    def _system_dict(self):
        import platform, subprocess
        mem = {}
        try:
            for line in Path("/proc/meminfo").read_text().splitlines()[:3]:
                k, v = line.split(":")
                mem[k] = int(v.split()[0]) * 1024
        except Exception:
            pass
        df = ""
        try:
            df = subprocess.run("df -h /sdcard 2>/dev/null || df -h .", shell=True,
                                capture_output=True, text=True, timeout=8).stdout.strip()
        except Exception:
            pass
        return {"platform": platform.platform(), "cpu_count": opt.cpu_count() if opt else os.cpu_count(),
                "ram_total_gb": round(mem.get("MemTotal", 0) / 1024 ** 3, 2),
                "ram_free_gb": round(mem.get("MemAvailable", 0) / 1024 ** 3, 2),
                "model_loaded": self.model_path, "has_llama": HAS_PYLOLM, "df": df}

    def _system_info(self, data):
        try:
            self._reply({"id": data.get("id"), "kind": "system", "result": self._system_dict()})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "error", "error": str(e)})

    # ---------------------------------------------------------------- download
    def _start_download(self, url_or_id, filename, req_id):
        url, fn0 = _hf_resolve(url_or_id)
        fn = re.sub(r"[^\w.\-]+", "_", filename or fn0)
        if not fn.lower().endswith(".gguf"):
            fn += ".gguf"
        did = req_id or f"dl{int(time.time())}"
        dest_dir = Path("/sdcard/Download")
        if not dest_dir.exists():
            dest_dir = Path(__file__).parent
        dest = dest_dir / fn
        self._downloads[str(did)] = {"state": "downloading", "filename": fn, "path": str(dest),
                                     "received": 0, "total": 0, "error": ""}
        def run():
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "ColabAIStudio/2.0"})
                with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
                    total = int(r.headers.get("Content-Length") or 0)
                    self._downloads[str(did)]["total"] = total
                    done = 0
                    while True:
                        chunk = r.read(1024 * 128)
                        if not chunk:
                            break
                        f.write(chunk)
                        done += len(chunk)
                        if total and done % (total // 20 + 1) < 131072:
                            st = {"id": did, "kind": "download_progress", "download_id": did,
                                  "filename": fn, "received": done, "total": total,
                                  "percent": round(done / total * 100, 1)}
                            self._downloads[str(did)].update(received=done, total=total)
                            self._reply(st)
                self._downloads[str(did)]["state"] = "done"
                self._reply({"id": did, "kind": "download_done", "download_id": did,
                             "filename": fn, "path": str(dest), "ok": True})
            except Exception as e:
                self._downloads[str(did)].update(state="error", error=str(e))
                self._reply({"id": did, "kind": "download_done", "download_id": did, "error": str(e)})
        threading.Thread(target=run, daemon=True).start()
        return {"download_id": did, "status": self._downloads[str(did)]}

    def _download(self, data):
        try:
            st = self._start_download(str(data.get("url") or data.get("hf_id") or data.get("id", "")),
                                      data.get("filename"), data.get("id"))
            self._reply({"id": data.get("id"), "kind": "download_started", **st})
        except Exception as e:
            self._reply({"id": data.get("id"), "kind": "error", "error": str(e)})

    # ------------------------------------------------------------- file picker
    def _pick_model(self):
        try:
            from plyer import filechooser
            filechooser.open_file(on_selection=self._on_model_selected, filters=["*.gguf"])
        except Exception as e:
            self._reply({"kind": "error", "error": f"Seletor indisponível: {e}"})

    def _on_model_selected(self, sel):
        if sel:
            threading.Thread(target=self._load_model, args=(str(sel[0]), None, None, None), daemon=True).start()


if __name__ == "__main__":
    AIStudio().run()
