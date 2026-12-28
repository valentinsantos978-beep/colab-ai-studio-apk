
import os, json, threading, subprocess
from pathlib import Path
from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.webview import WebView
from kivy.clock import Clock
from kivy.logger import Logger

# --- Configurar pylolm ------------------------------------------------------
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

class AIStudio(App):
    def build(self):
        root = BoxLayout(orientation="vertical")
        html_path = Path(__file__).parent / "assets" / "web" / "index.html"
        self.webview = WebView(
            url=html_path.as_uri(),
            enable_javascript=True,
            enable_dom_storage=True,
            enable_file_access=True,
        )
        root.add_widget(self.webview)
        self.webview.bind(on_url_change=self._on_url_change)
        self.model = None
        self._auto_load_model()
        return root

    # --- Carregamento automático do GGUF ------------------------------------
    def _auto_load_model(self):
        if not HAS_PYLOLM:
            return
        candidates = []
        # 1) modelo embutido no APK (se você colocou um .gguf na raiz do projeto)
        candidates.append(str(Path(__file__).parent / "model.gguf"))
        # 2) locais comuns no Android
        candidates += [
            "/sdcard/Download/model.gguf",
            "/sdcard/Download/qwen2.5-0.5b-instruct-q4_k_m.gguf",
        ]
        dl = Path("/sdcard/Download")
        if dl.exists():
            candidates += [str(p) for p in dl.glob("*.gguf")]
        for path in candidates:
            if os.path.exists(path):
                threading.Thread(target=self._load_model, args=(path,), daemon=True).start()
                return

    def _load_model(self, path):
        try:
            self.model = pylolm.Llama(model_path=path, n_ctx=2048, n_threads=4)
            self._reply({"ok": True, "model": path})
        except Exception as e:
            self._reply({"error": str(e)})

    # --- Bridge JS ↔ Python -------------------------------------------------
    def _on_url_change(self, instance, url):
        if url.startswith("kivy://"):
            from urllib.parse import urlparse, parse_qs, unquote
            p = urlparse(url)
            if p.netloc == "message":
                qs = parse_qs(p.query)
                data = json.loads(unquote(qs.get("data", ["{}"])[0]))
                self._handle(data)

    def _handle(self, data):
        action = data.get("action")
        if action == "chat":
            threading.Thread(target=self._chat, args=(data,), daemon=True).start()
        elif action == "pick_model":
            self._pick_model()
        elif action == "exec":
            threading.Thread(target=self._exec, args=(data,), daemon=True).start()

    def _reply(self, payload):
        Clock.schedule_once(lambda dt: self.webview.evaluate_javascript(
            f"window.__nativeReply && window.__nativeReply({json.dumps(payload)})"
        ))

    def _chat(self, data):
        if not self.model:
            self._reply({"error": "Nenhum modelo carregado"})
            return
        try:
            msgs = data.get("messages", [])
            out = self.model.create_chat_completion(msgs, max_tokens=512)
            self._reply({"content": out["choices"][0]["message"]["content"]})
        except Exception as e:
            self._reply({"error": str(e)})

    def _exec(self, data):
        cmd = data.get("command", "")
        allowed = ("ls", "cat", "echo", "pwd", "whoami", "uname", "df", "free")
        if not any(cmd.strip().startswith(a) for a in allowed):
            self._reply({"error": "Comando não permitido no APK"})
            return
        try:
            p = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=10)
            self._reply({"stdout": p.stdout, "stderr": p.stderr, "code": p.returncode})
        except Exception as e:
            self._reply({"error": str(e)})

    def _pick_model(self):
        try:
            from plyer import filechooser
            filechooser.open_file(on_selection=self._on_model_selected,
                                  filters=["*.gguf"])
        except Exception as e:
            self._reply({"error": f"Seletor indisponível: {e}"})

    def _on_model_selected(self, sel):
        if sel:
            threading.Thread(target=self._load_model, args=(sel[0],), daemon=True).start()

if __name__ == "__main__":
    AIStudio().run()
