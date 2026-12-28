// GERADO por tools/build_providers.py — não editar à mão.
// Catálogo de provedores de IA (OpenAI-compatíveis quando 'base' preenchida).
window.PROVIDERS = [
 {
  "id": "openai",
  "name": "OpenAI",
  "base": "https://api.openai.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "gpt-",
   "o1-",
   "o3-",
   "o4-",
   "chatgpt",
   "openai"
  ],
  "site": "openai.com",
  "openaiCompat": true
 },
 {
  "id": "anthropic",
  "name": "Anthropic",
  "base": "https://api.anthropic.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "anthropic",
  "cat": "Principais",
  "match": [
   "claude",
   "anthropic"
  ],
  "site": "anthropic.com",
  "openaiCompat": true
 },
 {
  "id": "google-ai-studio",
  "name": "Google AI Studio",
  "base": "https://generativelanguage.googleapis.com/v1beta/openai",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "gemini",
   "google/gemini"
  ],
  "site": "aistudio.google.com",
  "openaiCompat": true
 },
 {
  "id": "google-vertex-ai",
  "name": "Google Vertex AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "vertex",
   "gemini-pro",
   "gemini-flash"
  ],
  "site": "cloud.google.com",
  "openaiCompat": false
 },
 {
  "id": "microsoft-azure-openai",
  "name": "Microsoft Azure OpenAI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "gpt-",
   "azure"
  ],
  "site": "azure.microsoft.com",
  "openaiCompat": false
 },
 {
  "id": "azure-ai-foundry",
  "name": "Azure AI Foundry",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "phi-",
   "azure",
   "foundry"
  ],
  "site": "azure.microsoft.com",
  "openaiCompat": false
 },
 {
  "id": "aws-bedrock",
  "name": "AWS Bedrock",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "bedrock",
   "claude",
   "titan",
   "nova"
  ],
  "site": "aws.amazon.com",
  "openaiCompat": false
 },
 {
  "id": "aws-sagemaker",
  "name": "AWS SageMaker",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "sagemaker"
  ],
  "site": "aws.amazon.com",
  "openaiCompat": false
 },
 {
  "id": "meta-llama-api",
  "name": "Meta Llama API",
  "base": "https://api.llama.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "llama",
   "meta-llama",
   "llama-3",
   "llama-4"
  ],
  "site": "llama.com",
  "openaiCompat": true
 },
 {
  "id": "mistral-ai",
  "name": "Mistral AI",
  "base": "https://api.mistral.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "mistral",
   "codestral",
   "mixtral",
   "magistral",
   "devstral"
  ],
  "site": "mistral.ai",
  "openaiCompat": true
 },
 {
  "id": "cohere",
  "name": "Cohere",
  "base": "https://api.cohere.com/compatibility/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "command",
   "cohere",
   "aya"
  ],
  "site": "cohere.com",
  "openaiCompat": true
 },
 {
  "id": "deepseek",
  "name": "DeepSeek",
  "base": "https://api.deepseek.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "deepseek"
  ],
  "site": "deepseek.com",
  "openaiCompat": true
 },
 {
  "id": "xai",
  "name": "xAI",
  "base": "https://api.x.ai/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "grok",
   "x-ai"
  ],
  "site": "x.ai",
  "openaiCompat": true
 },
 {
  "id": "perplexity",
  "name": "Perplexity",
  "base": "https://api.perplexity.ai",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "sonar",
   "perplexity"
  ],
  "site": "perplexity.ai",
  "openaiCompat": true
 },
 {
  "id": "hugging-face",
  "name": "Hugging Face",
  "base": "https://router.huggingface.co/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "huggingface",
   "/"
  ],
  "site": "huggingface.co",
  "openaiCompat": true
 },
 {
  "id": "nvidia-nim",
  "name": "NVIDIA NIM",
  "base": "https://integrate.api.nvidia.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "nvidia",
   "nemotron",
   "llama3.1-nemotron"
  ],
  "site": "build.nvidia.com",
  "openaiCompat": true
 },
 {
  "id": "cloudflare-workers-ai",
  "name": "Cloudflare Workers AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "openai",
  "cat": "Principais",
  "match": [
   "@cf/",
   "workers-ai"
  ],
  "site": "cloudflare.com",
  "openaiCompat": false
 },
 {
  "id": "ibm-watsonx",
  "name": "IBM watsonx",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "granite",
   "watsonx",
   "ibm-granite"
  ],
  "site": "ibm.com",
  "openaiCompat": false
 },
 {
  "id": "oracle-oci-genai",
  "name": "Oracle OCI GenAI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "oci",
   "cohere-command",
   "llama"
  ],
  "site": "oracle.com",
  "openaiCompat": false
 },
 {
  "id": "snowflake-cortex",
  "name": "Snowflake Cortex",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "snowflake",
   "cortex",
   "arctic"
  ],
  "site": "snowflake.com",
  "openaiCompat": false
 },
 {
  "id": "databricks",
  "name": "Databricks",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "databricks",
   "dbx",
   "db-rx"
  ],
  "site": "databricks.com",
  "openaiCompat": false
 },
 {
  "id": "sap-ai-core",
  "name": "SAP AI Core",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Principais",
  "match": [
   "sap",
   "s4hana"
  ],
  "site": "sap.com",
  "openaiCompat": false
 },
 {
  "id": "ai21-labs",
  "name": "AI21 Labs",
  "base": "https://api.ai21.com/studio/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "jamba",
   "ai21"
  ],
  "site": "ai21.com",
  "openaiCompat": true
 },
 {
  "id": "aleph-alpha",
  "name": "Aleph Alpha",
  "base": "https://api.aleph-alpha.com",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "aleph",
   "luminous",
   "pharia"
  ],
  "site": "aleph-alpha.com",
  "openaiCompat": false
 },
 {
  "id": "arcee-ai",
  "name": "Arcee AI",
  "base": "https://api.arcee.ai/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "arcee",
   "domino",
   "afm"
  ],
  "site": "arcee.ai",
  "openaiCompat": true
 },
 {
  "id": "adept",
  "name": "Adept",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "adept"
  ],
  "site": "adept.ai",
  "openaiCompat": false
 },
 {
  "id": "inflection-ai",
  "name": "Inflection AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "inflection",
   "pi-"
  ],
  "site": "inflection.ai",
  "openaiCompat": false
 },
 {
  "id": "01-ai",
  "name": "01.AI",
  "base": "https://api.lingyiwanwu.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "yi-large",
   "yi-",
   "01-ai"
  ],
  "site": "01-ai.com",
  "openaiCompat": true
 },
 {
  "id": "deepcogito",
  "name": "DeepCogito",
  "base": "https://api.deepcogito.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "cogito",
   "deepcogito"
  ],
  "site": "deepcogito.com",
  "openaiCompat": true
 },
 {
  "id": "reka-ai",
  "name": "Reka AI",
  "base": "https://api.reka.ai/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "reka"
  ],
  "site": "reka.ai",
  "openaiCompat": true
 },
 {
  "id": "writer",
  "name": "Writer",
  "base": "https://api.writer.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "palmyra",
   "writer"
  ],
  "site": "writer.com",
  "openaiCompat": true
 },
 {
  "id": "liquid-ai",
  "name": "Liquid AI",
  "base": "https://api.liquid.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "liquid",
   "lfm2"
  ],
  "site": "liquid.ai",
  "openaiCompat": true
 },
 {
  "id": "nous-research",
  "name": "Nous Research",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "nousresearch",
   "hermes"
  ],
  "site": "nousresearch.com",
  "openaiCompat": false
 },
 {
  "id": "allen-institute-ai2",
  "name": "Allen Institute (AI2)",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "allenai",
   "olmo",
   "tulu"
  ],
  "site": "allenai.org",
  "openaiCompat": false
 },
 {
  "id": "eleutherai",
  "name": "EleutherAI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "eleutherai",
   "pythia",
   "gpt-j"
  ],
  "site": "eleuther.ai",
  "openaiCompat": false
 },
 {
  "id": "tii-falcon",
  "name": "TII Falcon",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "tiiuae",
   "falcon"
  ],
  "site": "tii.ae",
  "openaiCompat": false
 },
 {
  "id": "upstage",
  "name": "Upstage",
  "base": "https://api.upstage.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "solar",
   "upstage",
   "solar-pro"
  ],
  "site": "upstage.ai",
  "openaiCompat": true
 },
 {
  "id": "lg-exaone",
  "name": "LG Exaone",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "exaone",
   "lg"
  ],
  "site": "lg.com",
  "openaiCompat": false
 },
 {
  "id": "naver-clova-studio",
  "name": "Naver Clova Studio",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "clova",
   "hyperclova",
   "naver"
  ],
  "site": "navercorp.com",
  "openaiCompat": false
 },
 {
  "id": "kakao-kanana",
  "name": "Kakao Kanana",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "kanana",
   "kakao"
  ],
  "site": "kakao.com",
  "openaiCompat": false
 },
 {
  "id": "sarvam-ai",
  "name": "Sarvam AI",
  "base": "https://api.sarvam.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "sarvam",
   "sarvbhasha"
  ],
  "site": "sarvam.ai",
  "openaiCompat": true
 },
 {
  "id": "krutrim",
  "name": "Krutrim",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "krutrim",
   "kruti"
  ],
  "site": "krutrim.com",
  "openaiCompat": false
 },
 {
  "id": "sakana-ai",
  "name": "Sakana AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "sakana"
  ],
  "site": "sakana.ai",
  "openaiCompat": false
 },
 {
  "id": "poolside",
  "name": "Poolside",
  "base": "https://api.poolside.ai/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Labs",
  "match": [
   "poolside",
   "laguna"
  ],
  "site": "poolside.ai",
  "openaiCompat": true
 },
 {
  "id": "stability-ai",
  "name": "Stability AI",
  "base": "https://api.stability.ai/v2beta",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "stability",
   "stablelm",
   "stable-diffusion"
  ],
  "site": "stability.ai",
  "openaiCompat": false
 },
 {
  "id": "black-forest-labs",
  "name": "Black Forest Labs",
  "base": "https://api.bfl.ai/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Labs",
  "match": [
   "flux",
   "bfl",
   "blackforest"
  ],
  "site": "blackforestlabs.ai",
  "openaiCompat": false
 },
 {
  "id": "alibaba-qwen-dashscope",
  "name": "Alibaba Qwen (DashScope)",
  "base": "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "qwen",
   "tongyi",
   "qwq"
  ],
  "site": "aliyun.com",
  "openaiCompat": true
 },
 {
  "id": "baidu-qianfan-ernie",
  "name": "Baidu Qianfan (ERNIE)",
  "base": "https://qianfan.baidubce.com/v2",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "ernie",
   "qianfan",
   "wenxin"
  ],
  "site": "cloud.baidu.com",
  "openaiCompat": true
 },
 {
  "id": "tencent-hunyuan",
  "name": "Tencent Hunyuan",
  "base": "https://api.hunyuan.cloud.tencent.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "hunyuan",
   "tencent"
  ],
  "site": "cloud.tencent.com",
  "openaiCompat": true
 },
 {
  "id": "zhipu-glm-bigmodel",
  "name": "Zhipu GLM (BigModel)",
  "base": "https://open.bigmodel.cn/api/paas/v4",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "glm",
   "chatglm",
   "zhipu",
   "thudm"
  ],
  "site": "bigmodel.cn",
  "openaiCompat": true
 },
 {
  "id": "moonshot-kimi",
  "name": "Moonshot Kimi",
  "base": "https://api.moonshot.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "kimi",
   "moonshot"
  ],
  "site": "moonshot.ai",
  "openaiCompat": true
 },
 {
  "id": "minimax",
  "name": "MiniMax",
  "base": "https://api.minimax.chat/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "minimax",
   "abab"
  ],
  "site": "minimax.chat",
  "openaiCompat": true
 },
 {
  "id": "stepfun",
  "name": "StepFun",
  "base": "https://api.stepfun.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "stepfun",
   "step-"
  ],
  "site": "stepfun.com",
  "openaiCompat": true
 },
 {
  "id": "baichuan",
  "name": "Baichuan",
  "base": "https://api.baichuan-ai.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "baichuan"
  ],
  "site": "baichuan-ai.com",
  "openaiCompat": true
 },
 {
  "id": "sensetime-sensenova",
  "name": "SenseTime SenseNova",
  "base": "https://api.sensenova.cn/compatible-mode/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "sensenova",
   "sensechat",
   "sensetime"
  ],
  "site": "sensenova.cn",
  "openaiCompat": true
 },
 {
  "id": "iflytek-spark",
  "name": "iFLYTEK Spark",
  "base": "https://spark-api-open.xf-yun.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "spark",
   "x1-",
   "iflytek"
  ],
  "site": "xfyun.cn",
  "openaiCompat": true
 },
 {
  "id": "bytedance-doubao-volcano",
  "name": "ByteDance Doubao (Volcano)",
  "base": "https://ark.cn-beijing.volces.com/api/v3",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "doubao",
   "volcengine",
   "ark"
  ],
  "site": "volcengine.com",
  "openaiCompat": true
 },
 {
  "id": "huawei-pangu",
  "name": "Huawei Pangu",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "pangu",
   "huawei"
  ],
  "site": "huaweicloud.com",
  "openaiCompat": false
 },
 {
  "id": "modelscope",
  "name": "ModelScope",
  "base": "https://api-inference.modelscope.cn/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "modelscope"
  ],
  "site": "modelscope.cn",
  "openaiCompat": true
 },
 {
  "id": "siliconflow",
  "name": "SiliconFlow",
  "base": "https://api.siliconflow.cn/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "China & Ásia",
  "match": [
   "siliconflow",
   "pro/"
  ],
  "site": "siliconflow.cn",
  "openaiCompat": true
 },
 {
  "id": "360-ai",
  "name": "360 AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "360gpt",
   "zhineng"
  ],
  "site": "ai.360.com",
  "openaiCompat": false
 },
 {
  "id": "kunlun-wanwu",
  "name": "Kunlun Wanwu",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "kunlun",
   "wanwu"
  ],
  "site": "kunlun.com",
  "openaiCompat": false
 },
 {
  "id": "hasagi-china-telecom-ai",
  "name": "Hasagi / China Telecom AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "teleai"
  ],
  "site": "chinatelecom.com.cn",
  "openaiCompat": false
 },
 {
  "id": "elyza-japao",
  "name": "ELYZA (Japão)",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "elyza"
  ],
  "site": "elyza.inc",
  "openaiCompat": false
 },
 {
  "id": "rina-japao",
  "name": "Rina (Japão)",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "rinna",
   "japanese-gpt"
  ],
  "site": "rinna.co.jp",
  "openaiCompat": false
 },
 {
  "id": "line-ai",
  "name": "LINE AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "line-ai"
  ],
  "site": "linecorp.com",
  "openaiCompat": false
 },
 {
  "id": "g42-emirados",
  "name": "G42 (Emirados)",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "g42",
   "jais"
  ],
  "site": "g42.ai",
  "openaiCompat": false
 },
 {
  "id": "mbzuai-jais",
  "name": "MBZUAI Jais",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "China & Ásia",
  "match": [
   "jais",
   "mbzuai"
  ],
  "site": "mbzuai.ac.ae",
  "openaiCompat": false
 },
 {
  "id": "scaleway-generative-apis",
  "name": "Scaleway Generative APIs",
  "base": "https://api.scaleway.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Europa & Regionais",
  "match": [
   "scaleway"
  ],
  "site": "scaleway.com",
  "openaiCompat": true
 },
 {
  "id": "ovhcloud-ai-endpoints",
  "name": "OVHcloud AI Endpoints",
  "base": "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Europa & Regionais",
  "match": [
   "ovh",
   "kepler"
  ],
  "site": "ovhcloud.com",
  "openaiCompat": true
 },
 {
  "id": "ionos-ai",
  "name": "IONOS AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "ionos"
  ],
  "site": "ionos.com",
  "openaiCompat": false
 },
 {
  "id": "deepl",
  "name": "DeepL",
  "base": "https://api.deepl.com/v2",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "deepl"
  ],
  "site": "deepl.com",
  "openaiCompat": false
 },
 {
  "id": "lighton-franca",
  "name": "LightOn (França)",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "lighton"
  ],
  "site": "lighton.ai",
  "openaiCompat": false
 },
 {
  "id": "bioptimus",
  "name": "Bioptimus",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "bioptimus"
  ],
  "site": "bioptimus.com",
  "openaiCompat": false
 },
 {
  "id": "helsing",
  "name": "Helsing",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "helsing"
  ],
  "site": "helsing.ai",
  "openaiCompat": false
 },
 {
  "id": "mistral-free-la-plateforme",
  "name": "Mistral Free (La Plateforme)",
  "base": "https://api.mistral.ai/v1",
  "auth": "free",
  "free": true,
  "proto": "openai",
  "cat": "Europa & Regionais",
  "match": [
   "mistral-small",
   "codestral"
  ],
  "site": "mistral.ai",
  "openaiCompat": true
 },
 {
  "id": "yandexgpt",
  "name": "YandexGPT",
  "base": "https://llm.api.cloud.yandex.net/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "yandex",
   "yagpt"
  ],
  "site": "yandex.cloud",
  "openaiCompat": false
 },
 {
  "id": "sber-gigachat",
  "name": "Sber GigaChat",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "gigachat",
   "sber"
  ],
  "site": "sber.ru",
  "openaiCompat": false
 },
 {
  "id": "t-bank-ai",
  "name": "T-Bank AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "tbank",
   "t-models"
  ],
  "site": "tbank.ru",
  "openaiCompat": false
 },
 {
  "id": "cohere-north",
  "name": "Cohere North",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Europa & Regionais",
  "match": [
   "cohere-north"
  ],
  "site": "cohere.com",
  "openaiCompat": false
 },
 {
  "id": "openrouter",
  "name": "OpenRouter",
  "base": "https://openrouter.ai/api/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "openrouter",
   "/"
  ],
  "site": "openrouter.ai",
  "openaiCompat": true
 },
 {
  "id": "together-ai",
  "name": "Together AI",
  "base": "https://api.together.xyz/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "together",
   "meta-llama/"
  ],
  "site": "together.ai",
  "openaiCompat": true
 },
 {
  "id": "fireworks-ai",
  "name": "Fireworks AI",
  "base": "https://api.fireworks.ai/inference/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "fireworks",
   "accounts/fireworks"
  ],
  "site": "fireworks.ai",
  "openaiCompat": true
 },
 {
  "id": "groq",
  "name": "Groq",
  "base": "https://api.groq.com/openai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "groq",
   "llama-3.3",
   "gemma2",
   "deepseek-r1-distill"
  ],
  "site": "groq.com",
  "openaiCompat": true
 },
 {
  "id": "deepinfra",
  "name": "DeepInfra",
  "base": "https://api.deepinfra.com/v1/openai",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "deepinfra"
  ],
  "site": "deepinfra.com",
  "openaiCompat": true
 },
 {
  "id": "novita-ai",
  "name": "Novita AI",
  "base": "https://api.novita.ai/openai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "novita"
  ],
  "site": "novita.ai",
  "openaiCompat": true
 },
 {
  "id": "hyperbolic",
  "name": "Hyperbolic",
  "base": "https://api.hyperbolic.xyz/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "hyperbolic"
  ],
  "site": "hyperbolic.xyz",
  "openaiCompat": true
 },
 {
  "id": "featherless-ai",
  "name": "Featherless AI",
  "base": "https://api.featherless.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "featherless"
  ],
  "site": "featherless.ai",
  "openaiCompat": true
 },
 {
  "id": "friendliai",
  "name": "FriendliAI",
  "base": "https://api.friendli.ai/serverless/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "friendli"
  ],
  "site": "friendli.ai",
  "openaiCompat": true
 },
 {
  "id": "chutes",
  "name": "Chutes",
  "base": "https://llm.chutes.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "chutes"
  ],
  "site": "chutes.ai",
  "openaiCompat": true
 },
 {
  "id": "cerebras",
  "name": "Cerebras",
  "base": "https://api.cerebras.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "cerebras",
   "llama3.1"
  ],
  "site": "cerebras.ai",
  "openaiCompat": true
 },
 {
  "id": "sambanova",
  "name": "SambaNova",
  "base": "https://api.sambanova.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "sambanova",
   "deepseek-r1"
  ],
  "site": "sambanova.ai",
  "openaiCompat": true
 },
 {
  "id": "vercel-ai-gateway",
  "name": "Vercel AI Gateway",
  "base": "https://ai-gateway.vercel.sh/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "vercel-ai-gateway",
   "ai-gateway"
  ],
  "site": "vercel.com",
  "openaiCompat": true
 },
 {
  "id": "portkey-ai",
  "name": "Portkey AI",
  "base": "https://api.portkey.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "portkey"
  ],
  "site": "portkey.ai",
  "openaiCompat": true
 },
 {
  "id": "helicone",
  "name": "Helicone",
  "base": "https://api.helicone.ai/openai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "helicone"
  ],
  "site": "helicone.ai",
  "openaiCompat": true
 },
 {
  "id": "litellm-proxy",
  "name": "LiteLLM Proxy",
  "base": "http://localhost:4000/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "litellm",
   "localhost:4000"
  ],
  "site": "litellm.ai",
  "openaiCompat": true
 },
 {
  "id": "ai-ml-api",
  "name": "AI/ML API",
  "base": "https://api.aimlapi.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "aimlapi"
  ],
  "site": "aimlapi.com",
  "openaiCompat": true
 },
 {
  "id": "atlas-cloud",
  "name": "Atlas Cloud",
  "base": "https://api.atlascloud.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "atlascloud"
  ],
  "site": "atlascloud.ai",
  "openaiCompat": true
 },
 {
  "id": "bytez",
  "name": "Bytez",
  "base": "https://api.bytez.com/models/v2",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "bytez"
  ],
  "site": "bytez.com",
  "openaiCompat": true
 },
 {
  "id": "clarifai",
  "name": "Clarifai",
  "base": "https://api.clarifai.com/v2/extras/openai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "clarifai"
  ],
  "site": "clarifai.com",
  "openaiCompat": true
 },
 {
  "id": "eden-ai",
  "name": "Eden AI",
  "base": "https://api.edenai.run/v2",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Gateways",
  "match": [
   "edenai"
  ],
  "site": "edenai.run",
  "openaiCompat": false
 },
 {
  "id": "puter",
  "name": "Puter",
  "base": "https://api.puter.com/puterai/openai/v1",
  "auth": "free",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "puter"
  ],
  "site": "puter.com",
  "openaiCompat": true
 },
 {
  "id": "chatanywhere",
  "name": "ChatAnywhere",
  "base": "https://api.chatanywhere.tech/v1",
  "auth": "free",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "chatanywhere"
  ],
  "site": "chatanywhere.tech",
  "openaiCompat": true
 },
 {
  "id": "api2d",
  "name": "API2D",
  "base": "https://api.api2d.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "api2d"
  ],
  "site": "api2d.com",
  "openaiCompat": true
 },
 {
  "id": "aihubmix",
  "name": "AIHubMix",
  "base": "https://aihubmix.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "aihubmix"
  ],
  "site": "aihubmix.com",
  "openaiCompat": true
 },
 {
  "id": "closeai",
  "name": "CloseAI",
  "base": "https://api.closeai-asia.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "closeai"
  ],
  "site": "closeai-asia.com",
  "openaiCompat": true
 },
 {
  "id": "ohmygpt",
  "name": "OhMyGPT",
  "base": "https://api.ohmygpt.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "ohmygpt"
  ],
  "site": "ohmygpt.com",
  "openaiCompat": true
 },
 {
  "id": "deepai",
  "name": "DeepAI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Gateways",
  "match": [
   "deepai"
  ],
  "site": "deepai.org",
  "openaiCompat": false
 },
 {
  "id": "openmodel",
  "name": "OpenModel",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Gateways",
  "match": [
   "openmodel"
  ],
  "site": "openmodel.ai",
  "openaiCompat": false
 },
 {
  "id": "kong-cloudflare-ai-gateway",
  "name": "Kong / Cloudflare AI Gateway",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Gateways",
  "match": [
   "ai-gateway",
   "gateway"
  ],
  "site": "cloudflare.com",
  "openaiCompat": false
 },
 {
  "id": "truefoundry-gateway",
  "name": "TrueFoundry Gateway",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Gateways",
  "match": [
   "truefoundry"
  ],
  "site": "truefoundry.com",
  "openaiCompat": false
 },
 {
  "id": "oneapi-newapi-self-host",
  "name": "OneAPI / NewAPI (self-host)",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "oneapi",
   "newapi"
  ],
  "site": "github.com",
  "openaiCompat": false
 },
 {
  "id": "berriai-router",
  "name": "BerriAI Router",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "openai",
  "cat": "Gateways",
  "match": [
   "berriai"
  ],
  "site": "berri.ai",
  "openaiCompat": false
 },
 {
  "id": "baseten",
  "name": "Baseten",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "baseten"
  ],
  "site": "baseten.co",
  "openaiCompat": false
 },
 {
  "id": "modal",
  "name": "Modal",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "modal"
  ],
  "site": "modal.com",
  "openaiCompat": false
 },
 {
  "id": "replicate",
  "name": "Replicate",
  "base": "https://api.replicate.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "replicate"
  ],
  "site": "replicate.com",
  "openaiCompat": false
 },
 {
  "id": "lepton-ai",
  "name": "Lepton AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "lepton"
  ],
  "site": "lepton.ai",
  "openaiCompat": false
 },
 {
  "id": "lambda-labs",
  "name": "Lambda Labs",
  "base": "https://api.lambdalabs.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "openai",
  "cat": "Nuvem & GPU",
  "match": [
   "lambda",
   "lambdalabs"
  ],
  "site": "lambda.ai",
  "openaiCompat": true
 },
 {
  "id": "coreweave",
  "name": "CoreWeave",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "coreweave"
  ],
  "site": "coreweave.com",
  "openaiCompat": false
 },
 {
  "id": "crusoe-cloud",
  "name": "Crusoe Cloud",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "crusoe"
  ],
  "site": "crusoecloud.com",
  "openaiCompat": false
 },
 {
  "id": "nebius-ai",
  "name": "Nebius AI",
  "base": "https://api.studio.nebius.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Nuvem & GPU",
  "match": [
   "nebius"
  ],
  "site": "nebius.com",
  "openaiCompat": true
 },
 {
  "id": "vultr-ai",
  "name": "Vultr AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "vultr"
  ],
  "site": "vultr.com",
  "openaiCompat": false
 },
 {
  "id": "digitalocean-gradient-ai",
  "name": "DigitalOcean Gradient AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "digitalocean",
   "gradient"
  ],
  "site": "digitalocean.com",
  "openaiCompat": false
 },
 {
  "id": "akamai-linode-ai",
  "name": "Akamai Linode AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "akamai",
   "linode"
  ],
  "site": "akamai.com",
  "openaiCompat": false
 },
 {
  "id": "anyscale-endpoints",
  "name": "Anyscale Endpoints",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "anyscale"
  ],
  "site": "anyscale.com",
  "openaiCompat": false
 },
 {
  "id": "runpod",
  "name": "RunPod",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "runpod"
  ],
  "site": "runpod.io",
  "openaiCompat": false
 },
 {
  "id": "vast-ai",
  "name": "Vast.ai",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "vast"
  ],
  "site": "vast.ai",
  "openaiCompat": false
 },
 {
  "id": "tensornet-skypilot",
  "name": "TensorNet / SkyPilot",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "skypilot"
  ],
  "site": "skypilot.co",
  "openaiCompat": false
 },
 {
  "id": "google-colab-esta-maquina",
  "name": "Google Colab (esta máquina)",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "colab"
  ],
  "site": "colab.research.google.com",
  "openaiCompat": false
 },
 {
  "id": "kaggle-gpu",
  "name": "Kaggle GPU",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "kaggle"
  ],
  "site": "kaggle.com",
  "openaiCompat": false
 },
 {
  "id": "lightning-ai",
  "name": "Lightning AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Nuvem & GPU",
  "match": [
   "lightning-ai"
  ],
  "site": "lightning.ai",
  "openaiCompat": false
 },
 {
  "id": "github-models",
  "name": "GitHub Models",
  "base": "https://models.github.ai/inference",
  "auth": "oauth",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "github-models",
   "models.github"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "github-copilot",
  "name": "GitHub Copilot",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "copilot"
  ],
  "site": "github.com",
  "openaiCompat": false
 },
 {
  "id": "cursor",
  "name": "Cursor",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "cursor"
  ],
  "site": "cursor.com",
  "openaiCompat": false
 },
 {
  "id": "windsurf-codeium",
  "name": "Windsurf (Codeium)",
  "base": "",
  "auth": "oauth",
  "free": true,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "codeium",
   "windsurf"
  ],
  "site": "codeium.com",
  "openaiCompat": false
 },
 {
  "id": "sourcegraph-cody",
  "name": "Sourcegraph Cody",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "cody",
   "sourcegraph"
  ],
  "site": "sourcegraph.com",
  "openaiCompat": false
 },
 {
  "id": "augment-code",
  "name": "Augment Code",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "augment"
  ],
  "site": "augmentcode.com",
  "openaiCompat": false
 },
 {
  "id": "cognition-devin",
  "name": "Cognition Devin",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "devin",
   "cognition"
  ],
  "site": "cognition.ai",
  "openaiCompat": false
 },
 {
  "id": "replit-ai",
  "name": "Replit AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "replit"
  ],
  "site": "replit.com",
  "openaiCompat": false
 },
 {
  "id": "vercel-v0",
  "name": "Vercel v0",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "v0",
   "vc"
  ],
  "site": "v0.dev",
  "openaiCompat": false
 },
 {
  "id": "bolt-new",
  "name": "Bolt.new",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "bolt.new",
   "stackblitz"
  ],
  "site": "bolt.new",
  "openaiCompat": false
 },
 {
  "id": "lovable",
  "name": "Lovable",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "lovable"
  ],
  "site": "lovable.dev",
  "openaiCompat": false
 },
 {
  "id": "cline-router",
  "name": "Cline Router",
  "base": "https://api.cline.bot/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "cline",
   "cline-router"
  ],
  "site": "cline.bot",
  "openaiCompat": true
 },
 {
  "id": "opencode-zen",
  "name": "OpenCode Zen",
  "base": "https://opencode.ai/zen/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "opencode",
   "zen"
  ],
  "site": "opencode.ai",
  "openaiCompat": true
 },
 {
  "id": "continue-dev",
  "name": "Continue.dev",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "continue.dev"
  ],
  "site": "continue.dev",
  "openaiCompat": false
 },
 {
  "id": "charm-crush",
  "name": "Charm Crush",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "crush",
   "charm"
  ],
  "site": "charm.land",
  "openaiCompat": false
 },
 {
  "id": "aider-local",
  "name": "Aider (local)",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "aider"
  ],
  "site": "aider.chat",
  "openaiCompat": false
 },
 {
  "id": "zed-ai",
  "name": "Zed AI",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "zed"
  ],
  "site": "zed.dev",
  "openaiCompat": false
 },
 {
  "id": "jetbrains-ai",
  "name": "JetBrains AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "jetbrains"
  ],
  "site": "jetbrains.com",
  "openaiCompat": false
 },
 {
  "id": "amazon-q-developer",
  "name": "Amazon Q Developer",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "amazon-q",
   "codewhisperer"
  ],
  "site": "aws.amazon.com",
  "openaiCompat": false
 },
 {
  "id": "google-gemini-code-assist",
  "name": "Google Gemini Code Assist",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Plataformas Dev",
  "match": [
   "code-assist",
   "gemini-code"
  ],
  "site": "cloud.google.com",
  "openaiCompat": false
 },
 {
  "id": "tabbyml-self-host",
  "name": "TabbyML (self-host)",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Plataformas Dev",
  "match": [
   "tabby"
  ],
  "site": "tabbyml.com",
  "openaiCompat": false
 },
 {
  "id": "ollama",
  "name": "Ollama",
  "base": "http://localhost:11434/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "ollama",
   "localhost:11434",
   "127.0.0.1:11434"
  ],
  "site": "ollama.com",
  "openaiCompat": true
 },
 {
  "id": "lm-studio",
  "name": "LM Studio",
  "base": "http://localhost:1234/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "lmstudio",
   "localhost:1234"
  ],
  "site": "lmstudio.ai",
  "openaiCompat": true
 },
 {
  "id": "llama-cpp-server",
  "name": "llama.cpp Server",
  "base": "http://localhost:8080/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "llama.cpp",
   "llama-server",
   "localhost:8080"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "localai",
  "name": "LocalAI",
  "base": "http://localhost:8080/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "localai"
  ],
  "site": "localai.io",
  "openaiCompat": true
 },
 {
  "id": "vllm",
  "name": "vLLM",
  "base": "http://localhost:8000/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "vllm",
   "localhost:8000"
  ],
  "site": "vllm.ai",
  "openaiCompat": true
 },
 {
  "id": "sglang",
  "name": "SGLang",
  "base": "http://localhost:30000/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "sglang"
  ],
  "site": "sglang.ai",
  "openaiCompat": true
 },
 {
  "id": "huggingface-tgi",
  "name": "HuggingFace TGI",
  "base": "http://localhost:8080/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "tgi",
   "text-generation-inference"
  ],
  "site": "huggingface.co",
  "openaiCompat": true
 },
 {
  "id": "text-generation-webui",
  "name": "text-generation-webui",
  "base": "http://localhost:5000/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "oobabooga",
   "textgen",
   "localhost:5000"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "koboldcpp",
  "name": "KoboldCpp",
  "base": "http://localhost:5001/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "kobold",
   "localhost:5001"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "gpt4all",
  "name": "GPT4All",
  "base": "http://localhost:4891/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "gpt4all",
   "localhost:4891"
  ],
  "site": "gpt4all.io",
  "openaiCompat": true
 },
 {
  "id": "jan",
  "name": "Jan",
  "base": "http://localhost:1337/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "jan",
   "menlo"
  ],
  "site": "jan.ai",
  "openaiCompat": true
 },
 {
  "id": "xinference",
  "name": "Xinference",
  "base": "http://localhost:9997/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "xinference",
   "localhost:9997"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "privategpt",
  "name": "PrivateGPT",
  "base": "http://localhost:5001/v1",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "privategpt"
  ],
  "site": "github.com",
  "openaiCompat": true
 },
 {
  "id": "anythingllm",
  "name": "AnythingLLM",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "custom",
  "cat": "Local",
  "match": [
   "anythingllm"
  ],
  "site": "anythingllm.com",
  "openaiCompat": false
 },
 {
  "id": "open-webui",
  "name": "Open WebUI",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "openwebui"
  ],
  "site": "openwebui.com",
  "openaiCompat": false
 },
 {
  "id": "llama-swap",
  "name": "llama-swap",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "llama-swap"
  ],
  "site": "github.com",
  "openaiCompat": false
 },
 {
  "id": "msty",
  "name": "Msty",
  "base": "",
  "auth": "local",
  "free": true,
  "proto": "custom",
  "cat": "Local",
  "match": [
   "msty"
  ],
  "site": "msty.ai",
  "openaiCompat": false
 },
 {
  "id": "enchanted-librechat",
  "name": "Enchanted / librechat",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "openai",
  "cat": "Local",
  "match": [
   "librechat"
  ],
  "site": "librechat.ai",
  "openaiCompat": false
 },
 {
  "id": "elevenlabs",
  "name": "ElevenLabs",
  "base": "https://api.elevenlabs.io/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "elevenlabs",
   "tts"
  ],
  "site": "elevenlabs.io",
  "openaiCompat": false
 },
 {
  "id": "deepgram",
  "name": "Deepgram",
  "base": "https://api.deepgram.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "deepgram",
   "stt"
  ],
  "site": "deepgram.com",
  "openaiCompat": false
 },
 {
  "id": "assemblyai",
  "name": "AssemblyAI",
  "base": "https://api.assemblyai.com/v2",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "assemblyai"
  ],
  "site": "assemblyai.com",
  "openaiCompat": false
 },
 {
  "id": "gladia",
  "name": "Gladia",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "gladia"
  ],
  "site": "gladia.io",
  "openaiCompat": false
 },
 {
  "id": "speechify",
  "name": "Speechify",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "speechify"
  ],
  "site": "speechify.com",
  "openaiCompat": false
 },
 {
  "id": "fal-ai",
  "name": "Fal.ai",
  "base": "https://api.fal.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "fal",
   "flux/fal"
  ],
  "site": "fal.ai",
  "openaiCompat": false
 },
 {
  "id": "runway",
  "name": "Runway",
  "base": "https://api.dev.runwayml.com/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "runway",
   "gen-3",
   "gen-4"
  ],
  "site": "runwayml.com",
  "openaiCompat": false
 },
 {
  "id": "luma-ai",
  "name": "Luma AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "luma",
   "dream-machine"
  ],
  "site": "lumalabs.ai",
  "openaiCompat": false
 },
 {
  "id": "pika-labs",
  "name": "Pika Labs",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "pika"
  ],
  "site": "pika.art",
  "openaiCompat": false
 },
 {
  "id": "midjourney",
  "name": "Midjourney",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "midjourney",
   "mj"
  ],
  "site": "midjourney.com",
  "openaiCompat": false
 },
 {
  "id": "ideogram",
  "name": "Ideogram",
  "base": "https://api.ideogram.ai/api/v1",
  "auth": "apiKey",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "ideogram"
  ],
  "site": "ideogram.ai",
  "openaiCompat": false
 },
 {
  "id": "leonardo-ai",
  "name": "Leonardo AI",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "leonardo"
  ],
  "site": "leonardo.ai",
  "openaiCompat": false
 },
 {
  "id": "adobe-firefly",
  "name": "Adobe Firefly",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "firefly",
   "adobe"
  ],
  "site": "adobe.com",
  "openaiCompat": false
 },
 {
  "id": "exa-search",
  "name": "Exa Search",
  "base": "https://api.exa.ai",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "exa",
   "search"
  ],
  "site": "exa.ai",
  "openaiCompat": false
 },
 {
  "id": "tavily",
  "name": "Tavily",
  "base": "https://api.tavily.com",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "tavily"
  ],
  "site": "tavily.com",
  "openaiCompat": false
 },
 {
  "id": "brave-search-api",
  "name": "Brave Search API",
  "base": "",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "brave-search"
  ],
  "site": "brave.com",
  "openaiCompat": false
 },
 {
  "id": "serpapi",
  "name": "SerpApi",
  "base": "https://serpapi.com/search.json",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "serpapi",
   "serper"
  ],
  "site": "serpapi.com",
  "openaiCompat": false
 },
 {
  "id": "serper-dev",
  "name": "Serper.dev",
  "base": "https://google.serper.dev",
  "auth": "apiKey",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "serper"
  ],
  "site": "serper.dev",
  "openaiCompat": false
 },
 {
  "id": "voyage-ai",
  "name": "Voyage AI",
  "base": "https://api.voyageai.com/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Especializados",
  "match": [
   "voyage",
   "embeddings"
  ],
  "site": "voyageai.com",
  "openaiCompat": true
 },
 {
  "id": "jina-ai",
  "name": "Jina AI",
  "base": "https://api.jina.ai/v1",
  "auth": "apiKey",
  "free": true,
  "proto": "openai",
  "cat": "Especializados",
  "match": [
   "jina",
   "reader",
   "jina-rerank"
  ],
  "site": "jina.ai",
  "openaiCompat": true
 },
 {
  "id": "pinecone",
  "name": "Pinecone",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "pinecone",
   "vector"
  ],
  "site": "pinecone.io",
  "openaiCompat": false
 },
 {
  "id": "nomic-embed-atlas",
  "name": "Nomic Embed / Atlas",
  "base": "",
  "auth": "custom",
  "free": true,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "nomic"
  ],
  "site": "nomic.ai",
  "openaiCompat": false
 },
 {
  "id": "bria-ai",
  "name": "Bria AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "bria"
  ],
  "site": "bria.ai",
  "openaiCompat": false
 },
 {
  "id": "photoroom",
  "name": "Photoroom",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "photoroom"
  ],
  "site": "photoroom.com",
  "openaiCompat": false
 },
 {
  "id": "aviary-canva-ai",
  "name": "Aviary / Canva AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Especializados",
  "match": [
   "canva"
  ],
  "site": "canva.com",
  "openaiCompat": false
 },
 {
  "id": "servicenow-now-llm",
  "name": "ServiceNow Now LLM",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "servicenow",
   "now-llm"
  ],
  "site": "servicenow.com",
  "openaiCompat": false
 },
 {
  "id": "salesforce-einstein",
  "name": "Salesforce Einstein",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "salesforce",
   "einstein"
  ],
  "site": "salesforce.com",
  "openaiCompat": false
 },
 {
  "id": "uipath-autopilot",
  "name": "UiPath Autopilot",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "uipath",
   "autopilot"
  ],
  "site": "uipath.com",
  "openaiCompat": false
 },
 {
  "id": "automation-anywhere",
  "name": "Automation Anywhere",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "automation-anywhere"
  ],
  "site": "automationanywhere.com",
  "openaiCompat": false
 },
 {
  "id": "freshworks-freddy-ai",
  "name": "Freshworks Freddy AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "freshworks",
   "freddy"
  ],
  "site": "freshworks.com",
  "openaiCompat": false
 },
 {
  "id": "hubspot-breeze",
  "name": "HubSpot Breeze",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "hubspot",
   "breeze"
  ],
  "site": "hubspot.com",
  "openaiCompat": false
 },
 {
  "id": "zoho-zia",
  "name": "Zoho Zia",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "zoho",
   "zia"
  ],
  "site": "zoho.com",
  "openaiCompat": false
 },
 {
  "id": "intercom-fin",
  "name": "Intercom Fin",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "intercom",
   "fin"
  ],
  "site": "intercom.com",
  "openaiCompat": false
 },
 {
  "id": "zendesk-ai",
  "name": "Zendesk AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "zendesk"
  ],
  "site": "zendesk.com",
  "openaiCompat": false
 },
 {
  "id": "oracle-fusion-ai",
  "name": "Oracle Fusion AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "fusion",
   "oracle-ai"
  ],
  "site": "oracle.com",
  "openaiCompat": false
 },
 {
  "id": "workday-ai",
  "name": "Workday AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "workday",
   "illuminate"
  ],
  "site": "workday.com",
  "openaiCompat": false
 },
 {
  "id": "sap-joule",
  "name": "SAP Joule",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "joule",
   "sap"
  ],
  "site": "sap.com",
  "openaiCompat": false
 },
 {
  "id": "atlassian-rovo",
  "name": "Atlassian Rovo",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "atlassian",
   "rovo"
  ],
  "site": "atlassian.com",
  "openaiCompat": false
 },
 {
  "id": "notion-ai",
  "name": "Notion AI",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "notion-ai"
  ],
  "site": "notion.so",
  "openaiCompat": false
 },
 {
  "id": "slack-ai-salesforce",
  "name": "Slack AI / Salesforce",
  "base": "",
  "auth": "custom",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "slack-ai"
  ],
  "site": "slack.com",
  "openaiCompat": false
 },
 {
  "id": "microsoft-365-copilot",
  "name": "Microsoft 365 Copilot",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "m365-copilot",
   "copilot-365"
  ],
  "site": "microsoft.com",
  "openaiCompat": false
 },
 {
  "id": "google-workspace-gemini",
  "name": "Google Workspace Gemini",
  "base": "",
  "auth": "oauth",
  "free": false,
  "proto": "custom",
  "cat": "Empresa",
  "match": [
   "workspace-gemini"
  ],
  "site": "workspace.google.com",
  "openaiCompat": false
 }
];
