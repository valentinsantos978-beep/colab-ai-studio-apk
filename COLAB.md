# Colab AI Studio — 1 célula no Google Colab

Um único notebook (`ColabAIStudio.ipynb`) com **uma célula**. Ao executar, ele:

1. **Sobe a interface na hora** (Material 3 Expressive) servida pelo `server.py`;
2. Instala o **llama-cpp-python por wheel já compilada** (CPU ou GPU/CUDA, sem compilar do zero);
3. **Compila o APK** com Buildozer — e guarda o cache do SDK/NDK no seu Google Drive,
   para a próxima compilação ser muito mais rápida (reinstala direto do cache).

## Como usar

1. Abra `ColabAIStudio.ipynb` no Google Colab.
2. (Opcional, acelera o modelo local) **Runtime → Alterar tipo de tempo de execução → GPU T4**.
3. Na variável `MODE` da célula escolha:
   - `"web+apk"` — interface imediata **e** compila o APK (recomendado);
   - `"web"` — só a interface (segundos);
   - `"apk"` — só compila o APK.
4. Execute a célula e aguarde. A interface abre na janela da célula;
   o APK é baixado automaticamente ao final (`ColabAIStudio.apk`).

> Na 1ª compilação o Buildozer baixa SDK + NDK (pode levar vários minutos).
> Com o cache no Drive, as seguintes reaproveitam tudo.

## Dentro do app

### 💬 Chat (terminal estilo OpenCode)
- Streaming token a token com medidor de **TPS** e barras de atividade.
- A IA executa **ferramentas** sozinha: `run_command`, `web_search`, `fetch_url`,
  arquivos, `system_info`, `download_gguf`, `load_model`, `benchmark_model`…
  (formato simples `<tool name="…">{…}</tool>` para modelos locais e
  function-calling nativo para provedores).
- Comandos rápidos: `/pesquisar …`, `/exec …`, `/bench`, `/modelo`, `/provedores`, `/ajuda`.

### 📦 Modelos GGUF
- **Importar:** arraste um `.gguf`, faça upload ou cole o ID do Hugging Face
  (ex.: `Qwen/Qwen2.5-1.5B-Instruct-GGUF:qwen2.5-1.5b-instruct-q4_k_m.gguf`) — com progresso.
- **Otimização automática de RAM + TPS** (`ai_optimizer.py`): perfis
  Ultraleve/Turbo/Equilibrado/Qualidade/Automático, contexto, threads ideais,
  batch, **KV cache quantizado (Q4/Q8)**, mmap, Flash Attention e GPU layers,
  com estimativa de RAM antes de carregar.
- **Benchmark** real de tokens/s e tempo do 1º token.

### ☁️ Provedores (212 embutidos)
- Catálogo gerado por `tools/build_providers.py` em 10 categorias
  (Principais, Labs, China & Ásia, Europa, Gateways, Nuvem/GPU, Dev, Local, Especializados, Empresa).
- **Autodeteção:** cole o ID do modelo (`deepseek-chat`, `meta-llama/Llama-3.1-8B`…)
  e o app encontra o provedor, a URL e já deixa tudo pronto.
- Por provedor: chave de API (fica só no seu aparelho), URL editável,
  **Testar conexão** e **Buscar modelos** (`GET /models`).
- Provedores locais inclusos: Ollama, LM Studio, llama.cpp, vLLM, LocalAI…

### ⌨️ Terminal & Ferramentas
- Shell real (na VM do Colab) com histórico ↑/↓, atalhos e confirmação para comandos perigosos.
- Busca web sem chave (DuckDuckGo) e lista de ferramentas com liga/desliga.

## No APK (GitHub Actions)

O mesmo `assets/web/index.html` roda no APK; o `main.py` faz a ponte com o
pylolm (modelo local), comandos seguros, download de GGUF, busca e provedores.
Basta dar push que o workflow `build-apk.yml` gera o APK.

## Rodar localmente (teste rápido)

```bash
pip install llama-cpp-python   # opcional; sem ele só provedores/web funcionam
python3 server.py --host 127.0.0.1 --port 7860
# abra http://127.0.0.1:7860
```
