"""ai_optimizer.py — Otimizador de modelos GGUF para RAM mínima + TPS máxima.

Usado tanto pelo app Android (main.py + pylolm) quanto pelo servidor do
Google Colab (server.py + llama-cpp-python). Sem dependências externas:
só stdlib. As recomendações são heurísticas conservadoras baseadas no
tamanho do arquivo, na RAM livre real e no número de núcleos.
"""
from __future__ import annotations

import os
import re
from pathlib import Path

PROFILES = ("ultraleve", "turbo", "equilibrado", "qualidade", "auto")


def parse_quant(path) -> str:
    name = Path(str(path)).name.lower()
    m = re.search(r"(f16|f32|bf16|q8_0|q6_k|q5_k_[ms]|q4_k_[ms]|q4_0|q4_1|"
                  r"q3_k_[msl]|q3_0|q2_k|iq\d[._a-z]*|q\d[._a-z0-9]*)", name)
    return m.group(1).upper() if m else "DESCONHECIDO"


def available_ram_bytes() -> int:
    try:  # Linux/Android/Colab
        for line in Path("/proc/meminfo").read_text().splitlines():
            if line.startswith("MemAvailable:"):
                return int(line.split()[1]) * 1024
    except Exception:
        pass
    try:
        pages = os.sysconf("SC_PAGE_SIZE")
        free_pages = os.sysconf("SC_AVPHYS_PAGES")
        return int(pages) * int(free_pages)
    except Exception:
        pass
    try:
        import psutil  # opcional
        return int(psutil.virtual_memory().available)
    except Exception:
        return 2 * 1024 ** 3  # chute conservador: 2 GB


def total_ram_bytes() -> int:
    try:
        for line in Path("/proc/meminfo").read_text().splitlines():
            if line.startswith("MemTotal:"):
                return int(line.split()[1]) * 1024
    except Exception:
        pass
    return available_ram_bytes()


def cpu_count() -> int:
    try:
        return max(1, len(os.sched_getaffinity(0)))  # type: ignore[attr-defined]
    except Exception:
        return max(1, os.cpu_count() or 4)


def _kv_gb(size_gb: float, ctx: int, kv: str | None) -> float:
    """Estimativa do KV cache por 1k tokens, relativa ao tamanho do modelo."""
    per_1k = {"q4_0": 0.010, "q5_0": 0.014, "q5_1": 0.014, "q8_0": 0.022}
    factor = per_1k.get((kv or "f16").lower(), 0.045)  # f16 = maior qualidade
    return size_gb * factor * (ctx / 1024.0)


def recommend(model_path, profile: str = "auto", overrides: dict | None = None) -> dict:
    overrides = dict(overrides or {})
    path = Path(str(model_path))
    try:
        size_gb = path.stat().st_size / 1024 ** 3
    except Exception:
        size_gb = 1.0
    free_gb = available_ram_bytes() / 1024 ** 3
    cores = cpu_count()
    quant = parse_quant(path)
    notes: list[str] = []

    profile = (profile or "auto").lower()
    if profile == "auto":
        ratio = free_gb / max(size_gb, 0.05)
        if ratio < 1.3:
            profile, why = "ultraleve", "RAM muito apertada para este modelo"
        elif ratio < 2.2:
            profile, why = "turbo", "priorizar velocidade (TPS) com RAM curta"
        elif ratio < 3.6:
            profile, why = "equilibrado", "bom equilíbrio velocidade x contexto"
        else:
            profile, why = "qualidade", "há RAM de sobra: contexto e KV maiores"
        notes.append(f"Perfil auto → {profile}: {why} (livres {free_gb:.1f} GB / modelo {size_gb:.2f} GB).")

    if profile == "ultraleve":
        cfg = dict(n_ctx=1024, n_batch=256, type_k="q4_0", type_v="q4_0")
    elif profile == "turbo":
        cfg = dict(n_ctx=2048, n_batch=512, type_k="q4_0", type_v="q4_0")
    elif profile == "qualidade":
        cfg = dict(n_ctx=8192, n_batch=256, type_k="q8_0", type_v="q8_0")
    else:  # equilibrado
        cfg = dict(n_ctx=4096, n_batch=512, type_k="q8_0", type_v="q8_0")

    # Threads: todos os núcleos até 8 rende melhor em decode; acima disso,
    # SMT atrapalha. 1-2 núcleos a menos só se sobrarem muitos.
    threads = cores if cores <= 8 else 8
    cfg.update(
        n_threads=threads,
        n_ubatch=min(cfg["n_batch"], 512),
        n_gpu_layers=int(overrides.get("n_gpu_layers", 0)),
        use_mmap=bool(overrides.get("use_mmap", True)),
        use_mlock=bool(overrides.get("use_mlock", False)),
        flash_attn=bool(overrides.get("flash_attn", True)),
    )
    # overrides explícitos do usuário vencem
    for k in ("n_ctx", "n_threads", "n_batch", "n_ubatch", "type_k", "type_v",
              "n_gpu_layers", "use_mmap", "use_mlock", "flash_attn"):
        if k in overrides and overrides[k] not in (None, ""):
            cfg[k] = overrides[k]
    cfg["type_k"] = (cfg["type_k"] or None)
    cfg["type_v"] = (cfg["type_v"] or None)
    if cfg["type_k"] == "f16":
        cfg["type_k"] = cfg["type_v"] = None

    # Garante que a estimativa cabe em ~85% da RAM livre: reduz contexto.
    budget = free_gb * 0.85
    while True:
        kv = _kv_gb(size_gb, int(cfg["n_ctx"]), cfg["type_k"])
        est = size_gb + kv + 0.4  # pesos + KV + overhead runtime
        if est <= budget or int(cfg["n_ctx"]) <= 512:
            break
        cfg["n_ctx"] = max(512, int(cfg["n_ctx"]) // 2)
        notes.append(f"Contexto reduzido para {cfg['n_ctx']} tokens para caber na RAM.")
    if est > budget:
        notes.append("AVISO: mesmo com contexto mínimo a estimativa excede a RAM livre; "
                     "use um modelo menor/mais quantizado.")
    if cfg["type_k"] and str(cfg["type_k"]).startswith("q4"):
        notes.append("KV cache quantizado em Q4: menor RAM e decode mais rápido "
                     "(perda mínima de qualidade em textos longos).")
    if cfg["use_mmap"]:
        notes.append("mmap ligado: o SO pagina o modelo; RAM é usada só para as "
                     "partes acessadas — ideal para modelos grandes.")
    notes.append(f"Threads = {threads} (de {cores} núcleos detectados).")
    if quant in ("F16", "BF16"):
        notes.append("Modelo F16/BF16 é pesado; considere um GGUF Q4_K_M/Q5_K_M "
                     "para ~4x menos RAM e TPS bem maior.")

    return {
        "profile": profile,
        "quant": quant,
        "model_path": str(path),
        "model_size_gb": round(size_gb, 3),
        "ram_free_gb": round(free_gb, 2),
        "ram_total_gb": round(total_ram_bytes() / 1024 ** 3, 2),
        "cores": cores,
        "estimated_ram_gb": round(est, 2),
        "kv_cache_gb": round(kv, 3),
        **cfg,
        "notes": notes,
    }


def filter_kwargs(cls, kwargs: dict) -> dict:
    """Filtra kwargs para a assinatura real da classe (llama-cpp muda entre versões)."""
    try:
        import inspect
        params = inspect.signature(cls.__init__).parameters
        if any(p.kind == inspect.Parameter.VAR_KEYWORD for p in params.values()):
            return kwargs
        return {k: v for k, v in kwargs.items() if k in params}
    except Exception:
        return kwargs


def load_llama_cpp(model_path, settings: dict):
    """Carrega com llama-cpp-python usando as configurações otimizadas."""
    from llama_cpp import Llama  # import preguiçoso: só no Colab/servidor

    kwargs = dict(
        model_path=str(model_path),
        n_ctx=int(settings.get("n_ctx", 4096)),
        n_threads=int(settings.get("n_threads", cpu_count())),
        n_batch=int(settings.get("n_batch", 512)),
        n_ubatch=int(settings.get("n_ubatch", 512)),
        n_gpu_layers=int(settings.get("n_gpu_layers", 0)),
        use_mmap=bool(settings.get("use_mmap", True)),
        use_mlock=bool(settings.get("use_mlock", False)),
        flash_attn=bool(settings.get("flash_attn", True)),
        type_k=settings.get("type_k"),
        type_v=settings.get("type_v"),
        logits_all=False,
        verbose=False,
    )
    return Llama(**filter_kwargs(Llama, kwargs))
