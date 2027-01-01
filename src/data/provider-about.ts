/**
 * Page copy for /provider/<id>. Two short paragraphs, specific to this
 * provider — not the one-liner used in tables. Figures match providers.ts.
 */
export const PROVIDER_ABOUT: Record<string, string[]> = {
	'google-ai-studio': [
		'Google AI Studio is the console for the Gemini API. A free key is an email away, no card, and it is one of the few endpoints here that treats images, audio, video and PDFs as first-class input. The newest free model is Gemini Helium, released on 18 December 2026 with a million tokens of context.',
		'Google no longer publishes one general ceiling: limits depend on the model and the project, and AI Studio shows yours once you log in. Point the OpenAI SDK at generativelanguage.googleapis.com/v1beta/openai and keep the rest of your code. The trade: free-tier prompts may be used to improve Google’s models and read by reviewers, so nothing confidential belongs here.'
	],
	groq: [
		'Groq runs open models on its own LPU chips, which is why tokens come back faster than almost anyone else gives away. An email gets you the key. No card. The free chat list is GPT-OSS 120B, 20B and Safeguard plus Qwen 3.8 27B — Compound, Qwen 3.6, Llama, Kimi and DeepSeek left.',
		'Limits are per model: 10 requests a minute, 100 a day and 200K tokens a day; Safeguard drops to 3 a minute. Whisper and Orpheus speech sit on the same 10 and 100. OpenAI-compatible at api.groq.com/openai/v1; they also ship a native SDK if you want it.'
	],
	'nvidia-nim': [
		'NVIDIA NIM on build.nvidia.com is the evaluation endpoint for NIM microservices: one OpenAI-shaped API in front of 18 models with a free endpoint. Kimi K3.1 Pro, GLM 5.3 Flash, MiniMax M3.1 Flash, Nemotron 3 Ultra, Step 5 Preview and Laguna XS are the ones worth a look. DeepSeek left in September 2026.',
		'A phone number, never a card. Up to 40 requests a minute and a million tokens of context on the long models. NVIDIA says it is for evaluation, not production, and records what you send to improve its products — treat the key that way.'
	],
	openrouter: [
		'OpenRouter is a router, not a lab. One key, one /api/v1 URL, and it fans the request out to whoever actually serves the model. Anything whose id ends in :free is $0 in and $0 out; the same model without the suffix bills you. The openrouter/free alias picks a free model that matches the request.',
		'The free pool is 20 models right now — GLM 5.3, Nemotron 3 Ultra, Nemotron 3.5 Super VL, INTELLECT-4 and Gemma 4 31B among them — with up to 1M of context. MiniMax M3, Laguna and GLM 5.2 lost their :free ids. New accounts get 20 requests a minute and 50 a day; buying $10 of credits lifts the daily cap to 1,000.'
	],
	'amd-radeon': [
		'AMD Radeon Cloud’s Token Factory is a shared OpenAI-compatible API on AMD GPUs. Log in at developer.amd.com.cn/radeon/tokenfactory, open a model card and copy the key. Base URL is developer.amd.com.cn/radeon/api/v1. Sixteen models are published today, DeepSeek V4 and V4.1 Flash, Qwen 3.8 27B, GLM 5.3 Flash and Gemma 4 31B among them.',
		'It is free with a daily cap counted in points, which varies by account and resets at midnight in Beijing, plus 20 requests a minute. DeepSeek V4 Flash has 1M of context. AMD calls it a trial and development service, not one for production.'
	],
	requesty: [
		'Requesty is an OpenAI-compatible gateway: one key from app.requesty.ai/api-keys, base URL router.requesty.ai/v1. The free slice has shrunk to four models priced $0: Gemma 4 31B, Nemotron 3 Ultra, Nemotron 3.5 Lightning and Nemotron 3 Nano Omni. Ultra and Lightning go to 1M of context.',
		'New organisations get 200 requests a day and 20 a minute, shared across every free model, reset daily, no card. Paying organisations jump to 1,000 a day. The rest of the catalogue is pay-as-you-go plus 5%. EU traffic can use router.eu.requesty.ai/v1.'
	],
	vaaya: [
		'Vaaya is an OpenAI-compatible API (chat completions, responses and embeddings): one key from vaaya.ai/free-llm-api/key, base URL vaaya.ai/api/llm/v1. The free slice is four open-weight models: GPT-OSS 120B, DeepSeek V4.1 Flash (1M context), Gemma 4 26B (images in) and GPT-OSS 20B, plus Qwen3 Embedding 8B, Kokoro 82M speech and Whisper Large v3 Turbo transcription.',
		'Sign-up is free with no card; the key needs a GitHub account at least 90 days old; a newer one unlocks with a one-time $1 payment. 200,000 tokens a day and 30 requests a minute per account, reset at midnight IST. Prompts are not used to train models, though the request log keeps a short scrubbed prefix of the first message. The same key calls paid models once you add credit.'
	],
	'vercel-ai-gateway': [
		'Vercel AI Gateway is one OpenAI-compatible URL in front of hundreds of models, at the provider’s list price with no markup. Every team gets $5 of credits a month to spend on the free-tier subset: 127 language models, GPT-OSS 120B, GPT-5, DeepSeek V4.1 Flash, Llama 4 Maverick, MiniMax M3.1 Flash and Nemotron 3 Ultra among them. Base https://ai-gateway.vercel.sh/v1, key AI_GATEWAY_API_KEY.',
		'It now needs a payment method on file before the credit unlocks. The credit starts on the first request and refreshes monthly. Buy extra credits and the monthly $5 stops — you move to the paid tier. Free-tier requests have lower caps per model, and bringing your own key needs the paid tier.'
	],
	cerebras: [
		'Cerebras Cloud serves models from wafer-scale chips, which is why tokens come back in the thousands per second. The trial covers GPT-OSS 120B, Qwen 3.8 27B and, until 13 January 2027, a preview of Inkling 2 Small.',
		'Signup grants $5 once. A verified payment method unlocks it, it expires after 30 days, and it is not a standing free tier. The cap depends on the model: 300 requests a minute on Qwen 3.8 27B, 5 on GPT-OSS 120B. The trial window is 65K. OpenAI-compatible at api.cerebras.ai/v1.'
	],
	'cloudflare-workers-ai': [
		'Workers AI runs inference at Cloudflare’s edge, so a Worker can call a model without a round trip to a regional GPU farm. The free unit is 10,000 neurons a day, shared across the catalogue. Llama 3.3 70B, GPT-OSS 120B and Qwen 3.8 stay on that tier.',
		'The longest free window is 262K, on Qwen 3.8 27B. GLM 5.3, DeepSeek V4.1 Flash and Inkling 2 Small are Workers Paid only. The REST URL needs your {account_id}; inside a Worker, use the AI binding instead.'
	],
	cohere: [
		'Cohere’s Command models are built for RAG: embeddings, rerank and long-document chat on one key. The trial key needs no card and opens every Cohere model, Embed 5, Rerank 5, Parse and Transcribe included, but it is licensed for prototypes, not production.',
		'1,000 calls a month and 20 a minute per chat model. Command A+ (command-a-plus-05-2026) is the current flagship at 128K; Command A (command-a-03-2025) reaches 256K. The OpenAI-shaped path is /compatibility/v1; Cohere’s own API lives at /v2.'
	],
	deepseek: [
		'DeepSeek serves V4 Flash, V4 Pro and an experimental Flash Vision model from the source. OpenAI-compatible (and Anthropic-compatible), with a granted balance on sign-up rather than a standing daily quota. After that it is pay-as-you-go. Limits flex with load.',
		'1M of context, thinking or not on the same id — the old chat/reasoner split is gone. No card to start. If you want DeepSeek without going through a router, this is the door. Docs live at api-docs.deepseek.com.'
	],
	'cloud-modelscope': [
		'ModelScope is Alibaba’s public model hub. Its inference API, OpenAI-compatible, now runs on daily credits instead of a flat 2,000 requests: 200 for logging in and 50 more with Alibaba Cloud linked. A call costs 0.5, 1 or 2 credits, so the day is worth about 125 to 500 calls.',
		'We count 29 models served on those credits, Qwen 3.8 27B, Qwen4 35B, DeepSeek V4.1 Flash and GLM 4.7 Flash among them. Sign-up wants a phone number, and the API wants a linked Alibaba Cloud account with its identity check done, which is hard to pass from outside China.'
	],
	zai: [
		'Z.ai is Zhipu’s API, the lab behind GLM. Six models are free: GLM 4.7 Flash for text, GLM 4.6V Flash and 4.1V Thinking Flash for vision, GLM 4 Flash, CogView 3 Flash for images and CogVideoX Flash for video. OpenAI-compatible at open.bigmodel.cn/api/paas/v4.',
		'Sign-up takes a phone number, foreign ones included. Concurrency is per account and model, shown in the console. Text goes to 200K of context. The international portal at z.ai is a different account with its own host.'
	],
	ovhcloud: [
		'OVHcloud AI Endpoints is European serverless inference, hosted in France. The catalog lists 33 models and prices eight of them at €0: Olala mini, Summarise and Translate, four NVIDIA Riva TTS voices (EN/DE/ES/IT), and Stable Diffusion XL until 10 February 2027.',
		'You need a key from a Public Cloud project with a payment method, which gives 400 requests a minute. The other 25 models are pay-as-you-go. Anonymous calls used to be the draw here, but today the endpoint stops after one. OpenAI-compatible at oai.endpoints.kepler.ai.cloud.ovh.net/v1. They say your data is not used to train.'
	],
	'kilo-code': [
		'Kilo Code is an open-source coding agent, but the thing on this page is the gateway behind it: ai-gateway.kilo.ai/api/v1, OpenAI-compatible, hundreds of models, 11 of them free right now — Nemotron, INTELLECT-4 and Particle-1 among them. The Kilo CLI is a fork of OpenCode.',
		'The free models answer without a key — no email, no account. Anonymous traffic is 100 requests an hour per IP; signing in raises it to 300. A Kilo account is otherwise only needed for paid models or to bring your own upstream key.'
	],
	alibaba: [
		'Alibaba Model Studio (DashScope) is Qwen from the people who train it. New users get a one-off quota, usually 1M tokens per eligible model for 90 days, in the Singapore region. Qwen4 Max, Qwen 3.8 Max and Flash, Qwen 3.8 27B and DeepSeek V4 Pro are on the list.',
		'The account needs a phone number, a payment method and a billing address, and billing starts on its own when the quota ends unless you turn on Free Quota Only. Alibaba says it never trains on your data. OpenAI-compatible via /compatible-mode/v1, with up to 1M of context.'
	],
	siliconflow: [
		'SiliconFlow hosts Chinese open weights, and 15 of them cost nothing: Qwen 3.5 4B, Qwen 3 8B, GLM 4 9B, DeepSeek OCR, the BGE embeddings and a few more. Free chat models get 1,000 requests a minute each, OpenAI-compatible at api.siliconflow.cn/v1, with up to 262K of context.',
		'The catch is the identity check. Since May 2026 an unverified account cannot use the platform, and online verification only accepts Chinese documents. SiliconFlow says it does not train on your data. From outside China, look elsewhere first.'
	],
	nebius: [
		'Nebius Token Factory (still billed as AI Studio in older consoles) is a European inference studio: dozens of open models, dual “fast” vs “base” prices, and $1 of trial credit for 30 days. Claiming it needs a payment method.',
		'Not a standing free tier — when the dollar is gone you top up. Llama 3.3 70B is the example id in their current OpenAPI. OpenAI-compatible at api.studio.nebius.com/v1.'
	],
	vllm: [
		'vLLM is the serving engine production actually uses: PagedAttention, continuous batching, an OpenAI-compatible server on localhost:8000/v1. You bring the GPU.',
		'`vllm serve Qwen/Qwen3-8B` and you are done. CUDA or ROCm first, with TPU, CPU and Apple Silicon supported too; on a Mac, MLX is the simpler route. No quota, no key, nothing leaving the machine.'
	],
	mlx: [
		'mlx-lm is the language-model package on top of MLX, Apple’s array framework. On an M-series Mac it is the fastest local path, because it uses unified memory instead of fighting for a discrete GPU.',
		'Apple Silicon only. `mlx_lm.server --model mlx-community/Qwen3-8B-4bit` serves OpenAI-compat on localhost:8080/v1. Context is whatever your unified memory holds.'
	],
	llamafile: [
		'llamafile is Mozilla’s trick: one file that is both the GGUF weights and the runtime (llama.cpp plus Cosmopolitan Libc). Download, chmod +x, run. No install, no Python, no Docker.',
		'`--server` exposes OpenAI-compat on port 8080. Context is -c at launch. The right tool when you want to hand someone a model as an executable.'
	],
	ollama: [
		'Ollama is the local default: one CLI, a model library, an OpenAI-compatible server on localhost:11434/v1. `ollama pull llama3.3` once, then call it like any other provider.',
		'macOS, Linux, Windows. No quota. The request never leaves the machine unless you opt into Cloud. If you want a GUI instead, LM Studio; if you want production batching, vLLM.'
	],
	'lm-studio': [
		'LM Studio is the desktop app for people who would rather not touch a terminal: browse GGUF and MLX, download, chat, then open the Developer tab and start the local server on localhost:1234/v1.',
		'Same deal as Ollama — unlimited, private, your RAM is the ceiling — with a GUI and a built-in chat. Start the server before your editor tries to call it.'
	],
	'llama-cpp': [
		'llama.cpp is the C++ engine almost every other local tool wraps. No Python, no dependencies beyond a compiler (or a release binary). `llama-server -hf ggml-org/gpt-oss-120b-GGUF` speaks OpenAI on port 9931, or 8080 on builds from before October 2026.',
		'Context is -c at launch. CPU, Metal, CUDA, ROCm. Use this when you want the metal, or when Ollama and LM Studio are too much app around the model.'
	],
	jan: [
		'Jan is an open-source ChatGPT-shaped desktop app that runs 100% offline. The local server is localhost:1337/v1, OpenAI-compatible, so editors can talk to it the same way they talk to LM Studio.',
		'Download, pick a model, chat. No account. The point is the UI, not a new engine — under the hood it is still local weights on your machine.'
	],
}
