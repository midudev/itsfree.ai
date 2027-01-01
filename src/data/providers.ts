/**
 * Technical details for every provider that exposes an API, keyed by the
 * resource id in src/data/resources.ts. This is what powers /provider/<id>.
 *
 * Figures come from each provider’s own docs and live /models lists. Bump
 * `verified` only after checking that provider against them.
 */

export type Requirement = 'none' | 'email' | 'phone' | 'card'

/** Native client library, when the provider ships one worth using */
export interface Sdk {
	/** Template id in src/data/snippets.ts */
	id: string
	name: string
	npm?: string
	pip?: string
}

export interface Provider {
	/** Base URL for the OpenAI-compatible endpoint */
	baseUrl: string
	apiKeyUrl: string
	/** Environment variable the examples read the key from */
	envVar: string
	/** Model id used in the code examples */
	exampleModel: string
	requirement: Requirement
	/** Day this entry was last checked against the official source, YYYY-MM-DD */
	verified: string
	freeModels?: number
	maxContext?: string
	rateLimit?: string
	modalities?: string[]
	openaiCompatible: boolean
	docsUrl?: string
	sdk?: Sdk
	/** Anything a newcomer would trip over */
	gotchas?: string[]
}

export const PROVIDERS: Record<string, Provider> = {
	'google-ai-studio': {
		baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
		apiKeyUrl: 'https://aistudio.google.com/apikey',
		envVar: 'GEMINI_API_KEY',
		exampleModel: 'gemini-helium',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 30,
		maxContext: '1M',
		rateLimit: 'Set per model and project; AI Studio shows yours',
		modalities: ['text', 'audio', 'video', 'pdf', 'vision', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://ai.google.dev/gemini-api/docs',
		sdk: { id: 'google-genai', name: 'Google GenAI SDK', npm: '@google/genai', pip: 'google-genai' },
		gotchas: [
			'Free-tier prompts may be used to improve Google’s models and read by human reviewers. Do not send anything confidential. In the EEA, Switzerland and the UK the paid-service data terms apply instead.',
			'Image generation has no free tier. Gemini 3.7 Flash, 3.5 Flash and 2.5 Flash are retired ids that now route to newer models.',
			'Some free projects must pass a phone QR check before they can call the API.',
			'The OpenAI-compatible path ends in /openai — the native SDK uses a different base URL entirely.'
		]
	},
	groq: {
		baseUrl: 'https://api.groq.com/openai/v1',
		apiKeyUrl: 'https://console.groq.com/keys',
		envVar: 'GROQ_API_KEY',
		exampleModel: 'openai/gpt-oss-120b',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 4,
		maxContext: '131K',
		rateLimit: '10 requests/minute, 100 requests/day, 200K tokens/day per model',
		modalities: ['text', 'image', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://console.groq.com/docs',
		sdk: { id: 'groq', name: 'Groq SDK', npm: 'groq-sdk', pip: 'groq' },
		gotchas: [
			'Rate limits are per model and shared by the whole organisation. GPT-OSS Safeguard is tighter: 3 requests/minute and 2K tokens/minute, against 10 and 8K on the other three.',
			'Compound, Compound Mini and Qwen 3.6 were shut down in September 2026. Llama 3.3, Kimi K2 and DeepSeek are Enterprise-only or retired.'
		]
	},
	'nvidia-nim': {
		baseUrl: 'https://integrate.api.nvidia.com/v1',
		apiKeyUrl: 'https://build.nvidia.com/settings/api-keys',
		envVar: 'NVIDIA_API_KEY',
		exampleModel: 'nvidia/nemotron-3-ultra-550b-a55b',
		requirement: 'phone',
		verified: '2027-01-01',
		freeModels: 18,
		maxContext: '1M',
		rateLimit: 'Up to 40 requests/minute',
		modalities: ['text', 'image', 'audio', 'video', 'vision', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://docs.nvidia.com/nim/',
		gotchas: [
			'Phone verification is required, but no credit card.',
			'Meant for evaluation, not production traffic. Your input and output are recorded and can be used to improve NVIDIA’s AI models.',
			'The live /v1/models list has 33 ids, but only 18 have a free endpoint today. The rest are retired or marked as not free.',
			'40 requests a minute is the ceiling. It varies by model and drops when the endpoint is busy.'
		]
	},
	openrouter: {
		baseUrl: 'https://openrouter.ai/api/v1',
		apiKeyUrl: 'https://openrouter.ai/workspaces/default/keys',
		envVar: 'OPENROUTER_API_KEY',
		exampleModel: 'openrouter/free',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 20,
		maxContext: '1M',
		rateLimit: '20 requests/minute, 50 requests/day; a $10 top-up raises the day to 1,000',
		modalities: ['text', 'image', 'audio', 'video', 'speech', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://openrouter.ai/docs',
		gotchas: [
			'Model ids ending in :free are the zero-cost ones; the same model without the suffix bills you, and so do web search and other plugins on a :free call.',
			'Failed attempts count toward the daily cap, and a negative balance blocks the free models.',
			'The four Perplexity decider ids expire on 8 January 2027.'
		]
	},
	'amd-radeon': {
		baseUrl: 'https://developer.amd.com.cn/radeon/api/v1',
		apiKeyUrl: 'https://developer.amd.com.cn/radeon/tokenfactory',
		envVar: 'AMD_API_KEY',
		exampleModel: 'DeepSeek-V4-Flash',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 16,
		maxContext: '1M',
		rateLimit: '20 requests/minute per account, plus a daily cap in points',
		modalities: ['text', 'image', 'vision', 'reasoning', 'embedding'],
		openaiCompatible: true,
		docsUrl: 'https://developer.amd.com.cn/radeon/tokenfactory',
		gotchas: [
			'The daily cap is counted in points, not dollars. It differs between accounts and resets at 00:00 Beijing time.',
			'Prompts and outputs are logged for about two days. AMD says they are not used for training, and that the service is not for production.',
			'The portal lives on developer.amd.com.cn and some new accounts are reviewed before they get a key.',
			'Dedicated Model APIs on the same page are not part of the free pool: they spend account compute credits.'
		]
	},
	requesty: {
		baseUrl: 'https://router.requesty.ai/v1',
		apiKeyUrl: 'https://app.requesty.ai/api-keys',
		envVar: 'REQUESTY_API_KEY',
		exampleModel: 'google/gemma-4-31b-it',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 4,
		maxContext: '1M',
		rateLimit: '20 requests/minute, 200 requests/day',
		modalities: ['text', 'vision', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://docs.requesty.ai/features/free-models',
		gotchas: [
			'Only the $0 ids are free. The rest of the catalogue is pay-as-you-go plus 5%.',
			'The 200 requests/day and 20/minute caps are shared across every free model. Paying orgs get 1,000/day and 60/minute.',
			'The three NVIDIA models are marked as used for training. Gemma 4 31B is not.'
		]
	},
	vaaya: {
		baseUrl: 'https://vaaya.ai/api/llm/v1',
		apiKeyUrl: 'https://vaaya.ai/free-llm-api/key',
		envVar: 'VAAYA_API_KEY',
		exampleModel: 'vaaya/free',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 4,
		maxContext: '1M',
		rateLimit: '30 requests/minute, 200,000 tokens/day',
		modalities: ['text', 'image', 'vision', 'reasoning', 'embedding', 'speech'],
		openaiCompatible: true,
		docsUrl: 'https://vaaya.ai/free-llm-api',
		gotchas: [
			'The key needs a GitHub account at least 90 days old, one free key per GitHub account. No card.',
			'The 200,000 tokens a day are shared across the four chat models and reset at midnight IST (18:30 UTC). Embeddings (1,000,000 tokens a day), speech (5,000 characters) and transcription (30 minutes) have their own daily allowances.',
			'vaaya/free points at DeepSeek V4.1 Flash. Paid models on the same key need prepaid credit. Free models are not served in mainland China.'
		]
	},
	tokenharbor: {
		baseUrl: 'https://tokenharbor.ai/v1',
		apiKeyUrl: 'https://tokenharbor.ai/dashboard/api-keys',
		envVar: 'TOKEN_HARBOR_API_KEY',
		exampleModel: 'deepseek-v4.1-flash:free',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 2,
		maxContext: '1M',
		rateLimit: '60 requests/minute, 1,800 requests/hour per account',
		modalities: ['text', 'vision', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://tokenharbor.ai/docs',
		gotchas: [
			'Free models are off until you turn them on under Data & privacy in the dashboard; :free calls answer 403 before that.',
			'Send no private data: staff may read free-route prompts, and the companies that run the free models may train on them.',
			'The free allowance is value-based (a share of list price, size unpublished) and resets on a rolling 7-day window that starts with your first free request.',
			'Ids ending in :free are the zero-cost ones; the same id without the suffix bills your wallet.',
			'Free accounts cap a request at 4 MB.'
		]
	},
	'vercel-ai-gateway': {
		baseUrl: 'https://ai-gateway.vercel.sh/v1',
		apiKeyUrl: 'https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys',
		envVar: 'AI_GATEWAY_API_KEY',
		exampleModel: 'openai/gpt-oss-120b',
		requirement: 'card',
		verified: '2027-01-01',
		freeModels: 127,
		maxContext: '1M',
		rateLimit: 'Lower per-model caps on the free tier; 429 if you burst',
		modalities: ['text', 'image', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://vercel.com/docs/ai-gateway',
		gotchas: [
			'The team must add a valid payment method before the free credit works.',
			'The $5 monthly credit only spends on the free-tier subset. Claude, Gemini 4 and GPT-6 are paid.',
			'Buying AI Gateway Credits moves the team to the paid tier and the monthly $5 stops.',
			'The list below is the language models. Image, speech, embedding and other free ids are at vercel.com/ai-gateway/models?freeTier=true.'
		]
	},
	cerebras: {
		baseUrl: 'https://api.cerebras.ai/v1',
		apiKeyUrl: 'https://cloud.cerebras.ai/',
		envVar: 'CEREBRAS_API_KEY',
		exampleModel: 'qwen-3.8-27b',
		requirement: 'card',
		verified: '2027-01-01',
		freeModels: 3,
		maxContext: '65K',
		rateLimit: 'Per model: Qwen 3.8 27B 300 requests/minute; GPT-OSS 120B 5/minute and 1M tokens/day',
		modalities: ['text', 'image', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://inference-docs.cerebras.ai/',
		sdk: { id: 'cerebras', name: 'Cerebras Cloud SDK', npm: '@cerebras/cerebras_cloud_sdk', pip: 'cerebras_cloud_sdk' },
		gotchas: [
			'Signup grants $5 once. A verified payment method unlocks it and it expires after 30 days; there is no standing free tier.',
			'GPT-OSS 120B is capped at 5 requests/minute. Qwen 3.8 27B gets 300 a minute and 150K uncached tokens, so start there.',
			'Gemma 4 31B left on 3 September 2026. Inkling 2 Small is a preview available until 13 January 2027.'
		]
	},
	'cloudflare-workers-ai': {
		baseUrl: 'https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1',
		apiKeyUrl: 'https://dash.cloudflare.com/profile/api-tokens',
		envVar: 'CLOUDFLARE_API_TOKEN',
		exampleModel: '@cf/openai/gpt-oss-120b',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 49,
		maxContext: '262K',
		rateLimit: '10K neurons per day (shared across models), 300 requests/minute on text generation',
		modalities: ['text', 'image', 'audio', 'video', 'vision', 'code', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://developers.cloudflare.com/workers-ai/',
		gotchas: [
			'Swap {account_id} in the base URL for your own account id.',
			'Inside a Worker, use the AI binding instead — it skips the network hop and the token.',
			'GLM 5.3, DeepSeek V4.1 Flash and Inkling 2 Small are Workers Paid only. The longest free window is 262K on Qwen 3.8 27B.',
			'Cloudflare does not train on what you send. Retired ids answer 410, and two batches left in May and November 2026.'
		]
	},
	cohere: {
		baseUrl: 'https://api.cohere.com/compatibility/v1',
		apiKeyUrl: 'https://dashboard.cohere.com/api-keys',
		envVar: 'COHERE_API_KEY',
		exampleModel: 'command-a-plus-05-2026',
		requirement: 'email',
		verified: '2027-01-01',
		freeModels: 35,
		maxContext: '256K',
		rateLimit: '20 requests/minute per chat model, 1,000 calls/month',
		modalities: ['text', 'image', 'audio', 'embedding', 'rerank'],
		openaiCompatible: true,
		docsUrl: 'https://docs.cohere.com/',
		sdk: { id: 'cohere', name: 'Cohere SDK', npm: 'cohere-ai', pip: 'cohere' },
		gotchas: [
			'The free key is a trial key: fine for prototypes, not allowed for production or commercial use.',
			'Rerank runs at 10 requests a minute, not 20.',
			'Prompts can be used for training unless you opt out in the dashboard.',
			'Cohere’s own v2 endpoint lives at /v2 — /compatibility/v1 is the OpenAI-shaped one.'
		]
	},
	'cloud-modelscope': {
		baseUrl: 'https://api-inference.modelscope.cn/v1',
		apiKeyUrl: 'https://modelscope.cn/my/myaccesstoken',
		envVar: 'MODELSCOPE_API_KEY',
		exampleModel: 'Qwen/Qwen3.8-27B',
		requirement: 'phone',
		verified: '2027-01-01',
		freeModels: 29,
		maxContext: '1M',
		rateLimit: '200 credits/day for logging in, +50 with Alibaba Cloud linked; a call costs 0.5, 1 or 2',
		modalities: ['text', 'vision', 'reasoning', 'image'],
		openaiCompatible: true,
		gotchas: [
			'The key only works after you link an Alibaba Cloud account with real-name verification, which for individuals goes through Alipay.',
			'Credits are granted when you log in that day and expire the same day.',
			'Not for production: calling on after a 429 can get the account restricted or banned.'
		]
	},
	zai: {
		baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
		apiKeyUrl: 'https://bigmodel.cn/usercenter/proj-mgmt/apikeys',
		envVar: 'ZHIPU_API_KEY',
		exampleModel: 'glm-4.7-flash',
		requirement: 'phone',
		verified: '2027-01-01',
		freeModels: 6,
		maxContext: '200K',
		rateLimit: 'Concurrency set per account in the console',
		modalities: ['text', 'vision', 'reasoning', 'image', 'video'],
		openaiCompatible: true,
		gotchas: [
			'Only the Flash ids listed here are free. GLM 5.3 Flash is paid despite the name, and so are GLM 4.7, 5 and 5.4.',
			'bigmodel.cn accepts foreign phone numbers, and the API does not force identity verification.',
			'z.ai is the international portal: a separate account on api.z.ai/api/paas/v4, with GLM 4.7 Flash also listed as free.'
		]
	},
	ovhcloud: {
		baseUrl: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1',
		apiKeyUrl: 'https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/',
		envVar: 'OVH_AI_ENDPOINTS_ACCESS_TOKEN',
		exampleModel: 'Olala-v1.0-mini-7A1B',
		requirement: 'card',
		verified: '2027-01-01',
		freeModels: 8,
		maxContext: '62K',
		rateLimit: '400 requests/minute with a key',
		modalities: ['text', 'image', 'speech'],
		openaiCompatible: true,
		docsUrl: 'https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/',
		gotchas: [
			'The key needs a Public Cloud project with a payment method. Only the eight €0 models are free with it; the other 25 bill per token.',
			'The docs still promise 2 anonymous requests a minute. On 1 January 2027 the endpoint allowed one per model and IP, then answered 429 with a retry a year away.',
			'Stable Diffusion XL retires on 10 February 2027, which leaves seven free models.',
			'The four Riva voices answer on their own hosts, not on the OpenAI-compatible URL.'
		]
	},
	'kilo-code': {
		baseUrl: 'https://ai-gateway.kilo.ai/api/v1',
		apiKeyUrl: 'https://app.kilo.ai/profile',
		envVar: 'KILO_API_KEY',
		exampleModel: 'kilo-auto/free',
		requirement: 'none',
		verified: '2027-01-01',
		freeModels: 11,
		maxContext: '1M',
		rateLimit: '100 requests/hour per IP without an account, 300/hour signed in',
		modalities: ['text', 'image', 'audio', 'video', 'code', 'reasoning'],
		openaiCompatible: true,
		gotchas: [
			'The free models answer without a key: 100 requests an hour per IP, or 300 an hour once you sign in.',
			'Every free model is flagged as possibly training on prompts, so send no personal data.',
			'kilo-auto/free picks a free model for you, which survives the changes in the list better than a fixed id.'
		]
	},
	alibaba: {
		baseUrl: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1',
		apiKeyUrl: 'https://modelstudio.console.alibabacloud.com/ap-southeast-1/settings/api-key',
		envVar: 'DASHSCOPE_API_KEY',
		exampleModel: 'qwen3.8-flash',
		requirement: 'card',
		verified: '2027-01-01',
		freeModels: 50,
		maxContext: '1M',
		rateLimit: 'Usually 1M tokens per eligible model for 90 days, Singapore region only',
		modalities: ['text', 'vision', 'reasoning', 'image', 'video', 'audio', 'embedding'],
		openaiCompatible: true,
		docsUrl: 'https://www.alibabacloud.com/help/en/model-studio/',
		sdk: { id: 'dashscope', name: 'DashScope SDK', pip: 'dashscope' },
		gotchas: [
			'Turn on Free Quota Only in the console first. It is off by default, and once the quota runs out you are billed.',
			'Sign-up asks for a mobile number, a payment method and a billing address. Virtual cards are refused.',
			'Only models marked as eligible have quota, and only in the Singapore region. Use the -intl host.',
			'Image, video and speech models have smaller quotas in images, seconds or characters.'
		]
	},
	siliconflow: {
		baseUrl: 'https://api.siliconflow.cn/v1',
		apiKeyUrl: 'https://cloud.siliconflow.cn/account/ak',
		envVar: 'SILICONFLOW_API_KEY',
		exampleModel: 'Qwen/Qwen3.5-4B',
		requirement: 'phone',
		verified: '2027-01-01',
		freeModels: 15,
		maxContext: '262K',
		rateLimit: '1,000 requests/minute and 50K–80K tokens/minute per free chat model',
		modalities: ['text', 'vision', 'image', 'audio', 'embedding'],
		openaiCompatible: true,
		gotchas: [
			'Nothing works until you pass identity verification, and the online check only takes Chinese documents plus an Alipay face scan.',
			'Keys created before 9 December 2026 stopped working on 1 January 2027 after a leak. Create a new one.',
			'The free set is small open weights. The large models on this host are paid.'
		]
	},

	vllm: {
		baseUrl: 'http://localhost:8000/v1',
		apiKeyUrl: 'https://docs.vllm.ai/en/latest/getting_started/installation.html',
		envVar: 'VLLM_API_KEY',
		exampleModel: 'Qwen/Qwen3-8B',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Set with --max-model-len',
		rateLimit: 'None — it is your machine',
		modalities: ['text', 'vision'],
		openaiCompatible: true,
		docsUrl: 'https://docs.vllm.ai/',
		gotchas: [
			'Start the server first: `vllm serve Qwen/Qwen3-8B`.',
			'Built for NVIDIA and AMD GPUs. Apple Silicon works through the vLLM-Metal plugin; MLX is the simpler route on a Mac.'
		]
	},
	mlx: {
		baseUrl: 'http://localhost:8080/v1',
		apiKeyUrl: 'https://github.com/ml-explore/mlx-lm',
		envVar: 'MLX_API_KEY',
		exampleModel: 'mlx-community/Qwen3-8B-4bit',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Whatever your unified memory allows',
		rateLimit: 'None — it is your machine',
		modalities: ['text', 'vision'],
		openaiCompatible: true,
		docsUrl: 'https://github.com/ml-explore/mlx-lm',
		sdk: { id: 'mlx', name: 'mlx-lm', pip: 'mlx-lm' },
		gotchas: [
			'Apple Silicon only.',
			'Start the server first: `mlx_lm.server --model mlx-community/Qwen3-8B-4bit`.'
		]
	},
	llamafile: {
		baseUrl: 'http://localhost:8080/v1',
		apiKeyUrl: 'https://github.com/mozilla-ai/llamafile/releases',
		envVar: 'LLAMAFILE_API_KEY',
		exampleModel: 'LLaMA_CPP',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Set with -c at launch',
		rateLimit: 'None — it is your machine',
		modalities: ['text'],
		openaiCompatible: true,
		docsUrl: 'https://github.com/mozilla-ai/llamafile',
		gotchas: [
			'`chmod +x model.llamafile && ./model.llamafile --server` and you are done.'
		]
	},

	// Local runtimes: same OpenAI shape, but the server is yours
	ollama: {
		baseUrl: 'http://localhost:11434/v1',
		apiKeyUrl: 'https://ollama.com/download',
		envVar: 'OLLAMA_API_KEY',
		exampleModel: 'llama3.3',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Whatever your RAM allows',
		rateLimit: 'None — it is your machine',
		modalities: ['text', 'image', 'code', 'vision', 'reasoning'],
		openaiCompatible: true,
		docsUrl: 'https://docs.ollama.com/',
		sdk: { id: 'ollama', name: 'Ollama SDK', npm: 'ollama', pip: 'ollama' },
		gotchas: [
			'Run `ollama pull llama3.3` once before the first request.'
		]
	},
	'lm-studio': {
		baseUrl: 'http://localhost:1234/v1',
		apiKeyUrl: 'https://lmstudio.ai',
		envVar: 'LM_STUDIO_API_KEY',
		exampleModel: 'qwen3-8b',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Whatever your RAM allows',
		rateLimit: 'None — it is your machine',
		modalities: ['text', 'vision'],
		openaiCompatible: true,
		docsUrl: 'https://lmstudio.ai/docs',
		gotchas: [
			'Start the local server from the Developer tab before calling it.'
		]
	},
	'llama-cpp': {
		baseUrl: 'http://localhost:9931/v1',
		apiKeyUrl: 'https://github.com/ggml-org/llama.cpp/releases',
		envVar: 'LLAMA_CPP_API_KEY',
		exampleModel: 'gpt-oss-120b',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Set with -c at launch',
		rateLimit: 'None — it is your machine',
		modalities: ['text'],
		openaiCompatible: true,
		docsUrl: 'https://github.com/ggml-org/llama.cpp/tree/master/tools/server',
		gotchas: [
			'Launch the server first: `llama-server -hf ggml-org/gpt-oss-120b-GGUF`.',
			'The default port moved from 8080 to 9931 in October 2026. Older builds and the Docker images still use 8080; set yours with --port.'
		]
	},
	jan: {
		baseUrl: 'http://localhost:1337/v1',
		apiKeyUrl: 'https://jan.ai/download',
		envVar: 'JAN_API_KEY',
		exampleModel: 'llama3.3-70b',
		requirement: 'none',
		verified: '2027-01-01',
		maxContext: 'Whatever your RAM allows',
		rateLimit: 'None — it is your machine',
		modalities: ['text'],
		openaiCompatible: true,
		docsUrl: 'https://docs.jan.ai/'
	}
}

export function providerOf(id: string): Provider | undefined {
	return PROVIDERS[id]
}

/** '2026-09-02' → '2 Sep 2026'. Intl shortens September differently in each ICU version. */
export function formatVerified(date: string): string {
	const [, day, month, year] = new Date(date).toUTCString().split(/,? /)
	return `${Number(day)} ${month} ${year}`
}

/** Oldest check in the catalog: no provider is staler than this */
export const VERIFIED_SINCE = formatVerified(
	Object.values(PROVIDERS)
		.map((provider) => provider.verified)
		.sort()[0]
)

export const REQUIREMENT_LABEL: Record<Requirement, string> = {
	none: 'Nothing — no account',
	email: 'Email account, no card',
	phone: 'Phone verification, no card',
	card: 'Credit card required'
}

/** The one-word version used in the homepage table */
export const REQUIREMENT_SHORT: Record<Requirement, string> = {
	none: 'none',
	email: 'email',
	phone: 'phone',
	card: 'card'
}
