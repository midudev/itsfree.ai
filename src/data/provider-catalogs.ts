/**
 * Full free catalogue per hosted API, keyed by resource id.
 * Homepage Includes chips come from this catalogue (overflow → …).
 * Verified 2 Sep 2026 against live /models lists and official docs.
 */

import { MODEL_BY_SLUG, MODELS, type VendorId } from './models'

export interface CatalogModel {
	/** Identifier exactly as the API expects it */
	id: string
	name: string
}

export interface CatalogRow extends CatalogModel {
	/** Featured /model/<slug> page, when this id maps onto one */
	slug?: string
	vendor?: VendorId
}

export const PROVIDER_CATALOGS: Record<string, CatalogModel[]> = {
	iteracompute: [
		{ id: 'qwen/qwen3.8-27b', name: 'Qwen3.8-27B' },
	],
	"agnes-ai": [
		{ id: 'agnes-2.5-flash', name: 'Agnes 2.5 Flash' },
		{ id: 'agnes-2.5-flash-image', name: 'Agnes 2.5 Flash Image' },
		{ id: 'agnes-2.5-flash-video', name: 'Agnes 2.5 Flash Video' },
		{ id: 'agnes-2.0-flash', name: 'Agnes 2.0 Flash' },
		{ id: 'agnes-2.0', name: 'Agnes 2.0' },
	],
	"ai21": [
		{ id: 'jamba-mini-2', name: 'Jamba Mini 2' },
		{ id: 'jamba-large-1.6', name: 'Jamba Large 1.6' },
	],
	"aion-labs": [
		{ id: 'aion-labs/aion-2.0', name: 'Aion 2.0' },
		{ id: 'aion-labs/aion-3.0', name: 'Aion 3.0' },
		{ id: 'aion-labs/aion-3.0-mini', name: 'Aion 3.0 Mini' },
		{ id: 'aion-labs/aion-rp-llama-3.1-8b', name: 'Aion RP Llama 3.1 8B' },
	],
	"alibaba": [
		{ id: 'qwen3.7-plus', name: 'Qwen 3.7 Plus' },
		{ id: 'qwen3.6-plus', name: 'Qwen 3.6 Plus' },
		{ id: 'qwen3.5-plus', name: 'Qwen 3.5 Plus' },
		{ id: 'qwen3-coder-plus', name: 'Qwen 3 Coder Plus' },
		{ id: 'qwen3.5-plus-2026', name: 'Qwen 3.5 Plus long' },
	],
	"amd-radeon": [
		{ id: 'DeepSeek-V4-Flash-0731', name: 'DeepSeek V4 Flash' },
		{ id: 'DeepSeek-V4-Flash-Vision-Exp', name: 'DeepSeek V4 Flash Vision' },
		{ id: 'Qwen3.8-Flash-Next', name: 'Qwen3.8-Flash-Next' },
		{ id: 'MiniCPM-V46', name: 'MiniCPM-V 4.6' },
		{ id: 'MiniCPM5-1B', name: 'MiniCPM 5 1B' },
	],
	"cerebras": [
		{ id: 'gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: 'gemma-4-31b', name: 'Gemma 4 31B' },
	],
	"cloud-modelscope": [
		{ id: 'deepseek-ai/DeepSeek-V4-Flash-0731', name: 'DeepSeek V4 Flash' },
		{ id: 'deepseek-ai/DeepSeek-V4-Pro', name: 'DeepSeek V4 Pro' },
		{ id: 'deepseek-ai/DeepSeek-V4-Pro-0813', name: 'DeepSeek V4 Pro 0813' },
		{ id: 'early-access/EA-29B-A4B', name: 'EA 29B A4B' },
		{ id: 'MedAIBase/AntAngelMed', name: 'AntAngelMed' },
		{ id: 'meituan-longcat/LongCat-Flash-Lite', name: 'LongCat Flash Lite' },
		{ id: 'MiniMax/MiniMax-M1-80k', name: 'MiniMax M1' },
		{ id: 'MiniMax/MiniMax-M3', name: 'MiniMax M3' },
		{ id: 'mistralai/Mistral-Large-Instruct-2407', name: 'Mistral Large' },
		{ id: 'MusePublic/Qwen-Image-Edit', name: 'Qwen Image Edit' },
		{ id: 'opencompass/CompassJudger-1-32B-Instruct', name: 'CompassJudger 32B' },
		{ id: 'OpenGVLab/InternVL3_5-241B-A28B', name: 'InternVL 3.5' },
		{ id: 'PaddlePaddle/ERNIE-4.5-0.3B-PT', name: 'ERNIE 4.5 0.3B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-21B-A3B-PT', name: 'ERNIE 4.5 21B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-300B-A47B-PT', name: 'ERNIE 4.5 300B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-VL-28B-A3B-PT', name: 'ERNIE 4.5 VL 28B' },
		{ id: 'Qwen/Qwen-Image-Edit', name: 'Qwen Image Edit' },
		{ id: 'Qwen/Qwen3-14B', name: 'Qwen 3 14B' },
		{ id: 'Qwen/Qwen3-235B-A22B', name: 'Qwen 3 235B' },
		{ id: 'Qwen/Qwen3-235B-A22B-Instruct-2507', name: 'Qwen 3 235B Instruct' },
		{ id: 'Qwen/Qwen3-235B-A22B-Thinking-2507', name: 'Qwen 3 235B Thinking' },
		{ id: 'Qwen/Qwen3-30B-A3B', name: 'Qwen 3 30B-A3B' },
		{ id: 'Qwen/Qwen3-30B-A3B-Thinking-2507', name: 'Qwen 3 30B-A3B Thinking' },
		{ id: 'Qwen/Qwen3-4B', name: 'Qwen 3 4B' },
		{ id: 'Qwen/Qwen3-8B', name: 'Qwen 3 8B' },
		{ id: 'Qwen/Qwen3-Coder-30B-A3B-Instruct', name: 'Qwen 3 Coder 30B' },
		{ id: 'Qwen/Qwen3-Embedding-0.6B', name: 'Qwen 3 Embedding 0.6B' },
		{ id: 'Qwen/Qwen3-Embedding-4B', name: 'Qwen 3 Embedding 4B' },
		{ id: 'Qwen/Qwen3-Embedding-8B', name: 'Qwen 3 Embedding 8B' },
		{ id: 'Qwen/Qwen3-Next-80B-A3B-Instruct', name: 'Qwen 3 Next 80B' },
		{ id: 'Qwen/Qwen3-Next-80B-A3B-Thinking', name: 'Qwen 3 Next 80B Thinking' },
		{ id: 'Qwen/Qwen3-VL-235B-A22B-Instruct', name: 'Qwen 3 VL 235B' },
		{ id: 'Qwen/Qwen3-VL-8B-Instruct', name: 'Qwen 3 VL 8B' },
		{ id: 'Qwen/Qwen3-VL-8B-Thinking', name: 'Qwen 3 VL 8B Thinking' },
		{ id: 'Qwen/Qwen3.5-122B-A10B', name: 'Qwen 3.5 122B' },
		{ id: 'Qwen/Qwen3.5-27B', name: 'Qwen 3.5 27B' },
		{ id: 'Qwen/Qwen3.5-35B-A3B', name: 'Qwen 3.5 35B' },
		{ id: 'Qwen/Qwen3.5-397B-A17B', name: 'Qwen 3.5 397B' },
		{ id: 'Qwen/Qwen3.8-27B', name: 'Qwen 3.8 27B' },
		{ id: 'Qwen/Qwen3.8-Flash-Next', name: 'Qwen3.8-Flash-Next' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S1', name: 'Intern S1' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S1-mini', name: 'Intern S1 Mini' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S2-Preview', name: 'Intern S2' },
		{ id: 'stepfun-ai/Step-3.5-Flash', name: 'Step 3.5 Flash' },
		{ id: 'stepfun-ai/Step-3.7-Flash', name: 'Step 3.7 Flash' },
		{ id: 'Tencent-Hunyuan/Hy3', name: 'Hunyuan Hy3' },
		{ id: 'XGenerationLab/XiYanSQL-QwenCoder-32B-2412', name: 'XiYanSQL 32B' },
		{ id: 'XGenerationLab/XiYanSQL-QwenCoder-32B-2504', name: 'XiYanSQL 32B 2504' },
		{ id: 'ZhipuAI/GLM-4.7-Flash', name: 'GLM 4.7 Flash' },
		{ id: 'ZhipuAI/GLM-5.2', name: 'GLM 5.2' }
	],
	"cloudflare-workers-ai": [
		{ id: '@cf/openai/gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: '@cf/openai/gpt-oss-20b', name: 'GPT-OSS 20B' },
		{ id: '@cf/qwen/qwen3.8-27b', name: 'Qwen 3.8 27B' },
		{ id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', name: 'Llama 3.3 70B' },
		{ id: '@cf/meta/llama-4-scout-17b-16e-instruct', name: 'Llama 4 Scout' },
		{ id: '@cf/meta/llama-3.1-8b-instruct-fast', name: 'Llama 3.1 8B Fast' },
		{ id: '@cf/meta/llama-3.1-8b-instruct-fp8', name: 'Llama 3.1 8B FP8' },
		{ id: '@cf/meta/llama-3.2-11b-vision-instruct', name: 'Llama 3.2 11B Vision' },
		{ id: '@cf/meta/llama-3.2-1b-instruct', name: 'Llama 3.2 1B' },
		{ id: '@cf/meta/llama-3.2-3b-instruct', name: 'Llama 3.2 3B' },
		{ id: '@cf/google/gemma-4-26b-a4b-it', name: 'Gemma 4 26B' },
		{ id: '@cf/zai-org/glm-4.7-flash', name: 'GLM 4.7 Flash' },
		{ id: '@cf/ibm/granite-4.0-h-micro', name: 'Granite 4.0 H Micro' },
		{ id: '@cf/nvidia/nemotron-3-120b-a12b', name: 'Nemotron 3 Super' },
		{ id: '@cf/qwen/qwen3-30b-a3b-fp8', name: 'Qwen 3 30B-A3B' },
		{ id: '@cf/qwen/qwen2.5-coder-32b-instruct', name: 'Qwen 2.5 Coder 32B' },
		{ id: '@cf/qwen/qwq-32b', name: 'QwQ 32B' },
		{ id: '@cf/mistralai/mistral-small-3.1-24b-instruct', name: 'Mistral Small 3.1' },
		{ id: '@cf/deepseek-ai/deepseek-r1-distill-qwen-32b', name: 'DeepSeek R1 Distill 32B' },
		{ id: '@cf/meta/llama-guard-3-8b', name: 'Llama Guard 3 8B' },
		{ id: '@cf/openai/whisper-large-v3-turbo', name: 'Whisper Large V3 Turbo' },
		{ id: '@cf/baai/bge-m3', name: 'BGE M3' },
		{ id: '@cf/baai/bge-base-en-v1.5', name: 'BGE Base' },
		{ id: '@cf/google/embeddinggemma-300m', name: 'EmbeddingGemma 300M' },
		{ id: '@cf/black-forest-labs/flux-1-schnell', name: 'FLUX.1 Schnell' },
		{ id: '@cf/qwen/qwen3-embedding-0.6b', name: 'Qwen 3 Embedding 0.6B' },
		{ id: '@cf/google/gemma-3-12b-it', name: 'Gemma 3 12B' },
		{ id: '@cf/meta/llama-3.1-8b-instruct', name: 'Llama 3.1 8B' },
		{ id: '@cf/mistralai/mistral-7b-instruct-v0.2', name: 'Mistral 7B Instruct' },
		{ id: '@cf/llava-hf/llava-1.5-7b-hf', name: 'LLaVA 1.5 7B' },
		{ id: '@cf/openai/whisper', name: 'Whisper' },
		{ id: '@cf/deepgram/nova-3', name: 'Nova 3' },
		{ id: '@cf/myshell-ai/melotts', name: 'MeloTTS' },
		{ id: '@cf/stabilityai/stable-diffusion-xl-base-1.0', name: 'Stable Diffusion XL' },
		{ id: '@cf/microsoft/resnet-50', name: 'ResNet-50' },
		{ id: '@cf/facebook/bart-large-cnn', name: 'BART Large CNN' },
		{ id: '@cf/huggingface/distilbert-sst-2-int8', name: 'DistilBERT SST-2' },
		{ id: '@cf/defog/sqlcoder-7b-2', name: 'SQLCoder 7B' },
		{ id: '@cf/microsoft/phi-2', name: 'Phi-2' },
	],
	"cohere": [
		{ id: 'command-a-03-2025', name: 'Command A' },
		{ id: 'command-a-plus-05-2026', name: 'Command A+' },
		{ id: 'command-r-plus-08-2024', name: 'Command R+' },
		{ id: 'command-r-08-2024', name: 'Command R' },
		{ id: 'command-r7b-12-2024', name: 'Command R7B' },
		{ id: 'command-a-reasoning-08-2025', name: 'Command A Reasoning' },
		{ id: 'command-a-translate-08-2025', name: 'Command A Translate' },
		{ id: 'embed-v4.0', name: 'Embed v4' },
		{ id: 'embed-english-v3.0', name: 'Embed English v3' },
		{ id: 'embed-multilingual-v3.0', name: 'Embed Multilingual v3' },
		{ id: 'rerank-v3.5', name: 'Rerank v3.5' },
		{ id: 'rerank-english-v3.0', name: 'Rerank English v3' },
	],
	"deepseek": [
		{ id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash' },
		{ id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
		{ id: 'deepseek-v4-flash-vision-exp', name: 'DeepSeek V4 Flash Vision' },
	],
	"glhf": [
		{ id: 'hf:meta-llama/Meta-Llama-3.1-70B-Instruct', name: 'Llama 3.1 70B' },
		{ id: 'hf:meta-llama/Meta-Llama-3.1-8B-Instruct', name: 'Llama 3.1 8B' },
	],
	"google-ai-studio": [
		{ id: 'gemini-3.7-flash', name: 'Gemini 3.7 Flash' },
		{ id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash' },
		{ id: 'gemini-3.5-flash', name: 'Gemini 3.5 Flash' },
		{ id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash Lite' },
		{ id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash Lite' },
		{ id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash' },
		{ id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
		{ id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash Lite' },
		{ id: 'gemini-2.5-flash-image', name: 'Gemini 2.5 Flash Image' },
		{ id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash' },
		{ id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash Lite' },
		{ id: 'gemini-3.1-flash-image', name: 'Gemini 3.1 Flash Image' },
		{ id: 'gemini-3.1-flash-tts-preview', name: 'Gemini 3.1 Flash TTS' },
		{ id: 'gemini-2.5-flash-preview-tts', name: 'Gemini 2.5 Flash TTS' },
		{ id: 'gemini-embedding-001', name: 'Gemini Embedding 001' },
		{ id: 'gemini-embedding-2', name: 'Gemini Embedding 2' },
		{ id: 'imagen-4.0-fast-generate-001', name: 'Imagen 4 Fast' },
	],
	"groq": [
		{ id: 'openai/gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: 'openai/gpt-oss-20b', name: 'GPT-OSS 20B' },
		{ id: 'openai/gpt-oss-safeguard-20b', name: 'GPT-OSS Safeguard 20B' },
		{ id: 'qwen/qwen3.8-27b', name: 'Qwen 3.8 27B' },
		{ id: 'qwen/qwen3.6-27b', name: 'Qwen 3.6 27B' },
		{ id: 'groq/compound', name: 'Groq Compound' },
		{ id: 'groq/compound-mini', name: 'Groq Compound Mini' },
	],
	"huggingface": [
		{ id: 'zai-org/GLM-5.3-Flash', name: 'GLM-5.3-Flash' },
		{ id: 'zai-org/GLM-5.3', name: 'GLM-5.3' },
		{ id: 'Qwen/Qwen3.8-27B', name: 'Qwen3.8-27B' },
		{ id: 'moonshotai/Kimi-K3', name: 'Kimi-K3' },
		{ id: 'deepseek-ai/DeepSeek-V4-Flash-0731', name: 'DeepSeek-V4-Flash-0731' },
		{ id: 'ibm-granite/granite-4.2-30b', name: 'granite-4.2-30b' },
		{ id: 'zai-org/GLM-5.3-Flash-BF16', name: 'GLM-5.3-Flash-BF16' },
		{ id: 'meta-models/Muse-Glimmer-30B', name: 'Muse-Glimmer-30B' },
		{ id: 'google/gemma-4-31B-it', name: 'gemma-4-31B-it' },
		{ id: 'ibm-granite/granite-4.2-3b', name: 'granite-4.2-3b' },
		{ id: 'meta-llama/Llama-3.1-8B-Instruct', name: 'Llama-3.1-8B-Instruct' },
		{ id: 'ibm-granite/granite-4.2-8b', name: 'granite-4.2-8b' },
		{ id: 'zai-org/GLM-5.3-BF16', name: 'GLM-5.3-BF16' },
		{ id: 'Qwen/Qwen3.8-2.4T-A95B', name: 'Qwen3.8-2.4T-A95B' },
		{ id: 'deepseek-ai/DeepSeek-V4-Pro-0813', name: 'DeepSeek-V4-Pro-0813' },
		{ id: 'deepseek-ai/DeepSeek-V4-Flash', name: 'DeepSeek-V4-Flash' },
		{ id: 'Qwen/Qwen3.5-9B', name: 'Qwen3.5-9B' },
		{ id: 'thinkingmachines/Inkling-Small', name: 'Inkling-Small' },
		{ id: 'Qwen/Qwen3.6-35B-A3B', name: 'Qwen3.6-35B-A3B' },
		{ id: 'google/gemma-4-26B-A4B-it', name: 'gemma-4-26B-A4B-it' },
		{ id: 'tencent/Hy3', name: 'Hy3' },
		{ id: 'zai-org/GLM-5.2', name: 'GLM-5.2' },
		{ id: 'thinkingmachines/Inkling', name: 'Inkling' },
		{ id: 'inclusionAI/Ling-3.0-flash', name: 'Ling-3.0-flash' },
		{ id: 'openai/gpt-oss-20b', name: 'gpt-oss-20b' },
		{ id: 'openai/gpt-oss-120b', name: 'gpt-oss-120b' },
		{ id: 'MiniMaxAI/MiniMax-M3', name: 'MiniMax-M3' },
		{ id: 'deepseek-ai/DeepSeek-V4-Pro', name: 'DeepSeek-V4-Pro' },
		{ id: 'prism-ml/Ternary-Bonsai-27B-gguf', name: 'Ternary-Bonsai-27B-gguf' },
		{ id: 'zai-org/GLM-4.7-Flash', name: 'GLM-4.7-Flash' },
		{ id: 'deepseek-ai/DeepSeek-R1', name: 'DeepSeek-R1' },
		{ id: 'Qwen/Qwen3-8B', name: 'Qwen3-8B' },
		{ id: 'meta-llama/Llama-3.3-70B-Instruct', name: 'Llama-3.3-70B-Instruct' },
		{ id: 'Qwen/Qwen2.5-Coder-7B-Instruct', name: 'Qwen2.5-Coder-7B-Instruct' },
		{ id: 'nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4', name: 'NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4' },
		{ id: 'Qwen/Qwen3-Coder-Next', name: 'Qwen3-Coder-Next' },
		{ id: 'nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16', name: 'NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16' },
		{ id: 'Qwen/Qwen3-Coder-30B-A3B-Instruct', name: 'Qwen3-Coder-30B-A3B-Instruct' },
		{ id: 'Qwen/Qwen3-4B-Instruct-2507', name: 'Qwen3-4B-Instruct-2507' },
		{ id: 'Qwen/Qwen3.5-35B-A3B', name: 'Qwen3.5-35B-A3B' },
		{ id: 'Qwen/Qwen3.6-27B', name: 'Qwen3.6-27B' },
		{ id: 'XiaomiMiMo/MiMo-V2.5', name: 'MiMo-V2.5' },
		{ id: 'Qwen/Qwen2.5-Coder-32B-Instruct', name: 'Qwen2.5-Coder-32B-Instruct' },
		{ id: 'swiss-ai/Apertus-v1.5-8B', name: 'Apertus-v1.5-8B' },
		{ id: 'Qwen/Qwen3-14B', name: 'Qwen3-14B' },
		{ id: 'moonshotai/Kimi-K2.6', name: 'Kimi-K2.6' },
		{ id: 'zai-org/GLM-5.2-FP8', name: 'GLM-5.2-FP8' },
		{ id: 'moonshotai/Kimi-K2.7-Code', name: 'Kimi-K2.7-Code' },
		{ id: 'microsoft/phi-4', name: 'phi-4' },
		{ id: 'google/gemma-3-4b-it', name: 'gemma-3-4b-it' },
		{ id: 'Qwen/Qwen3-235B-A22B-Instruct-2507', name: 'Qwen3-235B-A22B-Instruct-2507' },
		{ id: 'swiss-ai/Apertus-v1.5-70B', name: 'Apertus-v1.5-70B' },
		{ id: 'Sao10K/L3-8B-Stheno-v3.2', name: 'L3-8B-Stheno-v3.2' },
		{ id: 'Qwen/Qwen3-30B-A3B', name: 'Qwen3-30B-A3B' },
		{ id: 'stepfun-ai/Step-3.7-Flash', name: 'Step-3.7-Flash' },
		{ id: 'Qwen/Qwen3-Next-80B-A3B-Instruct', name: 'Qwen3-Next-80B-A3B-Instruct' },
		{ id: 'deepseek-ai/DeepSeek-V3.2', name: 'DeepSeek-V3.2' },
		{ id: 'XiaomiMiMo/MiMo-V2.5-Pro', name: 'MiMo-V2.5-Pro' },
		{ id: 'meta-llama/Llama-4-Scout-17B-16E-Instruct', name: 'Llama-4-Scout-17B-16E-Instruct' },
		{ id: 'Qwen/Qwen3-32B', name: 'Qwen3-32B' },
		{ id: 'Qwen/Qwen3.5-397B-A17B', name: 'Qwen3.5-397B-A17B' },
		{ id: 'Qwen/Qwen3-235B-A22B', name: 'Qwen3-235B-A22B' },
		{ id: 'moonshotai/Kimi-K2.5', name: 'Kimi-K2.5' },
		{ id: 'google/gemma-3-27b-it', name: 'gemma-3-27b-it' },
		{ id: 'Qwen/Qwen3.5-27B', name: 'Qwen3.5-27B' },
		{ id: 'Qwen/Qwen3.5-122B-A10B', name: 'Qwen3.5-122B-A10B' },
		{ id: 'Qwen/Qwen3-235B-A22B-Thinking-2507', name: 'Qwen3-235B-A22B-Thinking-2507' },
		{ id: 'CohereLabs/tiny-aya-global', name: 'tiny-aya-global' },
		{ id: 'zai-org/GLM-5', name: 'GLM-5' },
		{ id: 'google/gemma-3-12b-it', name: 'gemma-3-12b-it' },
		{ id: 'NousResearch/Hermes-3-Llama-3.1-70B', name: 'Hermes-3-Llama-3.1-70B' },
		{ id: 'CohereLabs/tiny-aya-water', name: 'tiny-aya-water' },
		{ id: 'zai-org/GLM-5.1', name: 'GLM-5.1' },
		{ id: 'meta-llama/Llama-Guard-4-12B', name: 'Llama-Guard-4-12B' },
		{ id: 'Qwen/Qwen2.5-72B-Instruct', name: 'Qwen2.5-72B-Instruct' },
		{ id: 'zai-org/GLM-5.1-FP8', name: 'GLM-5.1-FP8' },
		{ id: 'swiss-ai/Apertus-8B-Instruct-2509', name: 'Apertus-8B-Instruct-2509' },
		{ id: 'deepseek-ai/DeepSeek-V3', name: 'DeepSeek-V3' },
		{ id: 'zai-org/GLM-4.7', name: 'GLM-4.7' },
		{ id: 'deepseek-ai/DeepSeek-V3-0324', name: 'DeepSeek-V3-0324' },
		{ id: 'deepseek-ai/DeepSeek-R1-Distill-Llama-8B', name: 'DeepSeek-R1-Distill-Llama-8B' },
		{ id: 'alpindale/WizardLM-2-8x22B', name: 'WizardLM-2-8x22B' },
		{ id: 'baidu/ERNIE-4.5-VL-424B-A47B-Base-PT', name: 'ERNIE-4.5-VL-424B-A47B-Base-PT' },
		{ id: 'deepseek-ai/DeepSeek-V3.2-Exp', name: 'DeepSeek-V3.2-Exp' },
		{ id: 'zai-org/GLM-4.6V-Flash', name: 'GLM-4.6V-Flash' },
		{ id: 'zai-org/AutoGLM-Phone-9B-Multilingual', name: 'AutoGLM-Phone-9B-Multilingual' },
		{ id: 'prism-ml/Ternary-Bonsai-27B-AWQ-4bit', name: 'Ternary-Bonsai-27B-AWQ-4bit' },
		{ id: 'Sao10K/L3-8B-Lunaris-v1', name: 'L3-8B-Lunaris-v1' },
		{ id: 'aisingapore/Gemma-SEA-LION-v4-27B-IT', name: 'Gemma-SEA-LION-v4-27B-IT' },
		{ id: 'meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8', name: 'Llama-4-Maverick-17B-128E-Instruct-FP8' },
		{ id: 'Qwen/Qwen3-VL-235B-A22B-Instruct', name: 'Qwen3-VL-235B-A22B-Instruct' },
		{ id: 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B', name: 'DeepSeek-R1-Distill-Llama-70B' },
		{ id: 'swiss-ai/Apertus-70B-Instruct-2509', name: 'Apertus-70B-Instruct-2509' },
		{ id: 'zai-org/GLM-4.5V', name: 'GLM-4.5V' },
		{ id: 'Qwen/Qwen3-VL-30B-A3B-Instruct', name: 'Qwen3-VL-30B-A3B-Instruct' },
		{ id: 'zai-org/GLM-4-32B-0414', name: 'GLM-4-32B-0414' },
		{ id: 'aisingapore/Qwen-SEA-LION-v4-32B-IT', name: 'Qwen-SEA-LION-v4-32B-IT' },
		{ id: 'Qwen/Qwen3-VL-235B-A22B-Thinking', name: 'Qwen3-VL-235B-A22B-Thinking' },
		{ id: 'Qwen/Qwen2.5-Coder-3B-Instruct', name: 'Qwen2.5-Coder-3B-Instruct' },
		{ id: 'MiniMaxAI/MiniMax-M1-80k', name: 'MiniMax-M1-80k' },
		{ id: 'speakleash/Bielik-11B-v3.0-Instruct', name: 'Bielik-11B-v3.0-Instruct' },
		{ id: 'Qwen/Qwen2.5-VL-72B-Instruct', name: 'Qwen2.5-VL-72B-Instruct' },
		{ id: 'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B', name: 'DeepSeek-R1-Distill-Qwen-7B' },
		{ id: 'moonshotai/Kimi-K2-Instruct', name: 'Kimi-K2-Instruct' },
		{ id: 'deepseek-ai/DeepSeek-R1-0528', name: 'DeepSeek-R1-0528' },
		{ id: 'zai-org/GLM-4.5', name: 'GLM-4.5' },
		{ id: 'deepseek-ai/DeepSeek-R1-Distill-Qwen-14B', name: 'DeepSeek-R1-Distill-Qwen-14B' },
		{ id: 'zai-org/GLM-4.5-Air', name: 'GLM-4.5-Air' },
		{ id: 'deepseek-ai/DeepSeek-V3.1', name: 'DeepSeek-V3.1' },
		{ id: 'zai-org/GLM-4.6-FP8', name: 'GLM-4.6-FP8' },
		{ id: 'Qwen/Qwen3-4B-Thinking-2507', name: 'Qwen3-4B-Thinking-2507' },
		{ id: 'Qwen/Qwen3-Coder-480B-A35B-Instruct', name: 'Qwen3-Coder-480B-A35B-Instruct' },
		{ id: 'deepseek-ai/DeepSeek-V3.1-Terminus', name: 'DeepSeek-V3.1-Terminus' },
		{ id: 'CohereLabs/c4ai-command-r-08-2024', name: 'c4ai-command-r-08-2024' },
		{ id: 'zai-org/GLM-4.6', name: 'GLM-4.6' },
		{ id: 'moonshotai/Kimi-K2-Instruct-0905', name: 'Kimi-K2-Instruct-0905' },
		{ id: 'stepfun-ai/Step-3.5-Flash', name: 'Step-3.5-Flash' },
		{ id: 'CohereLabs/aya-expanse-32b', name: 'aya-expanse-32b' },
		{ id: 'zai-org/GLM-4.7-FP8', name: 'GLM-4.7-FP8' },
		{ id: 'MiniMaxAI/MiniMax-M2', name: 'MiniMax-M2' },
		{ id: 'MiniMaxAI/MiniMax-M2.7', name: 'MiniMax-M2.7' },
		{ id: 'CohereLabs/c4ai-command-r7b-12-2024', name: 'c4ai-command-r7b-12-2024' },
		{ id: 'MiniMaxAI/MiniMax-M2.1', name: 'MiniMax-M2.1' },
		{ id: 'zai-org/GLM-4.5V-FP8', name: 'GLM-4.5V-FP8' },
		{ id: 'CohereLabs/c4ai-command-r7b-arabic-02-2025', name: 'c4ai-command-r7b-arabic-02-2025' },
		{ id: 'MiniMaxAI/MiniMax-M2.5', name: 'MiniMax-M2.5' },
		{ id: 'zai-org/GLM-4.6V', name: 'GLM-4.6V' },
		{ id: 'CohereLabs/c4ai-command-a-03-2025', name: 'c4ai-command-a-03-2025' },
		{ id: 'CohereLabs/aya-vision-32b', name: 'aya-vision-32b' },
		{ id: 'zai-org/GLM-4.6V-FP8', name: 'GLM-4.6V-FP8' },
		{ id: 'openai/gpt-oss-safeguard-20b', name: 'gpt-oss-safeguard-20b' },
		{ id: 'CohereLabs/command-a-reasoning-08-2025', name: 'command-a-reasoning-08-2025' },
		{ id: 'CohereLabs/command-a-translate-08-2025', name: 'command-a-translate-08-2025' },
		{ id: 'CohereLabs/tiny-aya-earth', name: 'tiny-aya-earth' },
		{ id: 'CohereLabs/tiny-aya-fire', name: 'tiny-aya-fire' },
	],
	"kilo-code": [
		{ id: 'kilo-auto/free', name: 'Auto Free' },
		{ id: 'stepfun/step-3.7-flash:free', name: 'StepFun: Step 3.7 Flash' },
		{ id: 'poolside/laguna-s-2.1:free', name: 'Laguna S 2.1' },
		{ id: 'minimax/minimax-m3:free', name: 'MiniMax M3' },
		{ id: 'inclusionai/ling-3.0-flash-fin:free', name: 'Ling 3.0 Flash Fin' },
		{ id: 'dots-studio/dots-3-note-preview:free', name: 'Dots3-Note Preview' },
		{ id: 'liquid/lfm-2.5-2.6b:free', name: 'LFM2.5-2.6B' },
		{ id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning' },
		{ id: 'thinkingmachines/inkling-small:free', name: 'Inkling Small' },
		{ id: 'thinkingmachines/inkling:free', name: 'Inkling' },
		{ id: 'poolside/laguna-xs-2.1:free', name: 'Laguna XS 2.1' },
		{ id: 'cohere/north-mini-code:free', name: 'North Mini Code' },
		{ id: 'nvidia/nemotron-3.5-content-safety:free', name: 'Nemotron 3.5 Content Safety' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni' },
		{ id: 'google/lyria-3-pro-preview', name: 'Lyria 3 Pro Preview' },
		{ id: 'google/lyria-3-clip-preview', name: 'Lyria 3 Clip Preview' },
		{ id: 'minimax/minimax-m2.7:free', name: 'MiniMax M2.7' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b:free', name: 'Nemotron 3 Super' },
		{ id: 'openrouter/free', name: 'OpenRouter Free Models Router' },
	],
	"llm7": [
		{ id: 'gpt-oss', name: 'GPT-OSS 120B' },
		{ id: 'gemma4:31b', name: 'Gemma 4 31B' },
		{ id: 'minimax-m2.7', name: 'MiniMax M2.7' },
		{ id: 'codestral-latest', name: 'Codestral' },
		{ id: 'mistral-Nemo-Instruct-2407', name: 'Mistral Nemo' },
	],
	"mistral": [
		{ id: 'mistral-small-latest', name: 'Mistral Small' },
		{ id: 'mistral-small-2506', name: 'Mistral Small 2506' },
		{ id: 'open-mistral-nemo', name: 'Mistral Nemo' },
		{ id: 'codestral-latest', name: 'Codestral' },
		{ id: 'pixtral-12b-2409', name: 'Pixtral 12B' },
		{ id: 'labs-mistral-small', name: 'Labs Mistral Small' },
		{ id: 'mistral-embed', name: 'Mistral Embed' },
		{ id: 'mistral-moderation-latest', name: 'Mistral Moderation' },
		{ id: 'ocr-latest', name: 'Mistral OCR' },
		{ id: 'mistral-small-3.1-24b-instruct', name: 'Mistral Small 3.1' },
		{ id: 'devstral-small-latest', name: 'Devstral Small' },
		{ id: 'magistral-small-latest', name: 'Magistral Small' },
	],
	"nebius": [
		{ id: 'meta-llama/Llama-3.3-70B-Instruct', name: 'Llama 3.3 70B' },
	],
	"nscale": [
		{ id: 'meta-llama/Llama-4-Scout-17B-Instruct', name: 'Llama 4 Scout' },
		{ id: 'meta-llama/Llama-3.3-70B-Instruct', name: 'Llama 3.3 70B' },
	],
	"nvidia-nim": [
		{ id: '01-ai/yi-large', name: 'yi-large' },
		{ id: 'adept/fuyu-8b', name: 'fuyu-8b' },
		{ id: 'ai21labs/jamba-1.5-large-instruct', name: 'jamba-1.5-large-instruct' },
		{ id: 'aisingapore/sea-lion-7b-instruct', name: 'sea-lion-7b-instruct' },
		{ id: 'bigcode/starcoder2-15b', name: 'starcoder2-15b' },
		{ id: 'databricks/dbrx-instruct', name: 'dbrx-instruct' },
		{ id: 'deepseek-ai/deepseek-coder-6.7b-instruct', name: 'deepseek-coder-6.7b-instruct' },
		{ id: 'deepseek-ai/deepseek-v4-flash-0731', name: 'deepseek-v4-flash-0731' },
		{ id: 'deepseek-ai/deepseek-v4-pro-0813', name: 'deepseek-v4-pro-0813' },
		{ id: 'google/codegemma-1.1-7b', name: 'codegemma-1.1-7b' },
		{ id: 'google/codegemma-7b', name: 'codegemma-7b' },
		{ id: 'google/deplot', name: 'deplot' },
		{ id: 'google/diffusiongemma-26b-a4b-it', name: 'diffusiongemma-26b-a4b-it' },
		{ id: 'google/gemma-2b', name: 'gemma-2b' },
		{ id: 'google/gemma-3-12b-it', name: 'gemma-3-12b-it' },
		{ id: 'google/gemma-3-4b-it', name: 'gemma-3-4b-it' },
		{ id: 'google/gemma-4-31b-it', name: 'gemma-4-31b-it' },
		{ id: 'google/recurrentgemma-2b', name: 'recurrentgemma-2b' },
		{ id: 'ibm/granite-3.0-3b-a800m-instruct', name: 'granite-3.0-3b-a800m-instruct' },
		{ id: 'ibm/granite-3.0-8b-instruct', name: 'granite-3.0-8b-instruct' },
		{ id: 'ibm/granite-34b-code-instruct', name: 'granite-34b-code-instruct' },
		{ id: 'ibm/granite-8b-code-instruct', name: 'granite-8b-code-instruct' },
		{ id: 'meta/codellama-70b', name: 'codellama-70b' },
		{ id: 'meta/llama-3.2-11b-vision-instruct', name: 'llama-3.2-11b-vision-instruct' },
		{ id: 'meta/llama-3.2-90b-vision-instruct', name: 'llama-3.2-90b-vision-instruct' },
		{ id: 'meta/llama-guard-4-12b', name: 'llama-guard-4-12b' },
		{ id: 'meta/llama2-70b', name: 'llama2-70b' },
		{ id: 'meta/muse-glimmer-30b', name: 'muse-glimmer-30b' },
		{ id: 'microsoft/kosmos-2', name: 'kosmos-2' },
		{ id: 'microsoft/phi-3-vision-128k-instruct', name: 'phi-3-vision-128k-instruct' },
		{ id: 'microsoft/phi-3.5-moe-instruct', name: 'phi-3.5-moe-instruct' },
		{ id: 'minimaxai/minimax-m3', name: 'minimax-m3' },
		{ id: 'mistralai/codestral-22b-instruct-v0.1', name: 'codestral-22b-instruct-v0.1' },
		{ id: 'mistralai/mistral-7b-instruct-v0.3', name: 'mistral-7b-instruct-v0.3' },
		{ id: 'mistralai/mistral-large', name: 'mistral-large' },
		{ id: 'mistralai/mistral-large-2-instruct', name: 'mistral-large-2-instruct' },
		{ id: 'mistralai/mistral-nemotron', name: 'mistral-nemotron' },
		{ id: 'mistralai/mixtral-8x22b-v0.1', name: 'mixtral-8x22b-v0.1' },
		{ id: 'moonshotai/kimi-k2.6', name: 'kimi-k2.6' },
		{ id: 'moonshotai/kimi-k3', name: 'kimi-k3' },
		{ id: 'nv-mistralai/mistral-nemo-12b-instruct', name: 'mistral-nemo-12b-instruct' },
		{ id: 'nvidia/ai-synthetic-video-detector', name: 'ai-synthetic-video-detector' },
		{ id: 'nvidia/cosmos-reason2-8b', name: 'cosmos-reason2-8b' },
		{ id: 'nvidia/embed-qa-4', name: 'embed-qa-4' },
		{ id: 'nvidia/ising-calibration-1.5-31b', name: 'ising-calibration-1.5-31b' },
		{ id: 'nvidia/llama-3.1-nemoguard-8b-content-safety', name: 'llama-3.1-nemoguard-8b-content-safety' },
		{ id: 'nvidia/llama-3.1-nemoguard-8b-topic-control', name: 'llama-3.1-nemoguard-8b-topic-control' },
		{ id: 'nvidia/llama-3.1-nemotron-51b-instruct', name: 'llama-3.1-nemotron-51b-instruct' },
		{ id: 'nvidia/llama-3.1-nemotron-70b-instruct', name: 'llama-3.1-nemotron-70b-instruct' },
		{ id: 'nvidia/llama-3.1-nemotron-safety-guard-8b-v3', name: 'llama-3.1-nemotron-safety-guard-8b-v3' },
		{ id: 'nvidia/llama-3.1-nemotron-ultra-253b-v1', name: 'llama-3.1-nemotron-ultra-253b-v1' },
		{ id: 'nvidia/llama-3.2-nemoretriever-1b-vlm-embed-v1', name: 'llama-3.2-nemoretriever-1b-vlm-embed-v1' },
		{ id: 'nvidia/llama-3.2-nv-embedqa-1b-v1', name: 'llama-3.2-nv-embedqa-1b-v1' },
		{ id: 'nvidia/llama-nemotron-embed-vl-1b-v2', name: 'llama-nemotron-embed-vl-1b-v2' },
		{ id: 'nvidia/llama3-chatqa-1.5-70b', name: 'llama3-chatqa-1.5-70b' },
		{ id: 'nvidia/mistral-nemo-minitron-8b-8k-instruct', name: 'mistral-nemo-minitron-8b-8k-instruct' },
		{ id: 'nvidia/nemotron-3-embed-1b', name: 'nemotron-3-embed-1b' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning', name: 'nemotron-3-nano-omni-30b-a3b-reasoning' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b', name: 'nemotron-3-super-120b-a12b' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b', name: 'nemotron-3-ultra-550b-a55b' },
		{ id: 'nvidia/nemotron-3.5-content-safety', name: 'nemotron-3.5-content-safety' },
		{ id: 'nvidia/nemotron-3.5-lightning-30b-a3b', name: 'nemotron-3.5-lightning-30b-a3b' },
		{ id: 'nvidia/nemotron-4-340b-instruct', name: 'nemotron-4-340b-instruct' },
		{ id: 'nvidia/nemotron-4-340b-reward', name: 'nemotron-4-340b-reward' },
		{ id: 'nvidia/nemotron-nano-3-30b-a3b', name: 'nemotron-nano-3-30b-a3b' },
		{ id: 'nvidia/nemotron-parse', name: 'nemotron-parse' },
		{ id: 'nvidia/neva-22b', name: 'neva-22b' },
		{ id: 'nvidia/nv-embedqa-mistral-7b-v2', name: 'nv-embedqa-mistral-7b-v2' },
		{ id: 'nvidia/nvclip', name: 'nvclip' },
		{ id: 'nvidia/riva-translate-4b-instruct', name: 'riva-translate-4b-instruct' },
		{ id: 'nvidia/riva-translate-4b-instruct-v1.1', name: 'riva-translate-4b-instruct-v1.1' },
		{ id: 'nvidia/riva-translate-4b-instruct-v2', name: 'riva-translate-4b-instruct-v2' },
		{ id: 'nvidia/vila', name: 'vila' },
		{ id: 'openai/gpt-oss-120b', name: 'gpt-oss-120b' },
		{ id: 'openai/gpt-oss-20b', name: 'gpt-oss-20b' },
		{ id: 'poolside/laguna-xs-2.1', name: 'laguna-xs-2.1' },
		{ id: 'snowflake/arctic-embed-l', name: 'arctic-embed-l' },
		{ id: 'writer/palmyra-creative-122b', name: 'palmyra-creative-122b' },
		{ id: 'writer/palmyra-fin-70b-32k', name: 'palmyra-fin-70b-32k' },
		{ id: 'writer/palmyra-med-70b', name: 'palmyra-med-70b' },
		{ id: 'writer/palmyra-med-70b-32k', name: 'palmyra-med-70b-32k' },
		{ id: 'zyphra/zamba2-7b-instruct', name: 'zamba2-7b-instruct' },
	],
	"ollama-cloud": [
		{ id: 'glm-5.2', name: 'glm-5.2' },
		{ id: 'kimi-k2.6', name: 'kimi-k2.6' },
		{ id: 'kimi-k3', name: 'kimi-k3' },
		{ id: 'deepseek-v4-pro:0813', name: 'deepseek-v4-pro:0813' },
		{ id: 'minimax-m3', name: 'minimax-m3' },
		{ id: 'glm-5.1', name: 'glm-5.1' },
		{ id: 'glm-5.3', name: 'glm-5.3' },
		{ id: 'deepseek-v4-flash:0731', name: 'deepseek-v4-flash:0731' },
		{ id: 'gpt-oss:20b', name: 'gpt-oss:20b' },
		{ id: 'gpt-oss:120b', name: 'gpt-oss:120b' },
		{ id: 'minimax-m2.7', name: 'minimax-m2.7' },
		{ id: 'mistral-large-3:675b', name: 'mistral-large-3:675b' },
		{ id: 'nemotron-3-super', name: 'nemotron-3-super' },
		{ id: 'nemotron-3-nano:30b', name: 'nemotron-3-nano:30b' },
		{ id: 'gemma4:31b', name: 'gemma4:31b' },
		{ id: 'qwen3.5:397b', name: 'Qwen 3.5 397B' },
		{ id: 'nemotron-3-ultra', name: 'nemotron-3-ultra' },
		{ id: 'glm-5.3-flash', name: 'glm-5.3-flash' },
		{ id: 'kimi-k2.7-code', name: 'kimi-k2.7-code' },
	],
	"opencode-zen": [
		{ id: 'nemotron-3-ultra-free', name: 'Nemotron 3 Ultra' },
		{ id: 'nemotron-3-lightning-free', name: 'Nemotron 3 Lightning' },
		{ id: 'mimo-free', name: 'MiMo' },
		{ id: 'ling-flash-free', name: 'Ling Flash' },
		{ id: 'big-pickle', name: 'big-pickle' },
		{ id: 'muse-spark-free', name: 'Muse Spark' },
	],
	"openrouter": [
		{ id: 'inclusionai/ling-3.0-flash-fin:free', name: 'Ling 3.0 Flash Fin' },
		{ id: 'dots-studio/dots-3-note-preview:free', name: 'Dots3-Note Preview' },
		{ id: 'liquid/lfm-2.5-2.6b:free', name: 'LFM2.5-2.6B' },
		{ id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning' },
		{ id: 'thinkingmachines/inkling-small:free', name: 'Inkling Small' },
		{ id: 'poolside/laguna-s-2.1:free', name: 'Laguna S 2.1' },
		{ id: 'thinkingmachines/inkling:free', name: 'Inkling' },
		{ id: 'poolside/laguna-xs-2.1:free', name: 'Laguna XS 2.1' },
		{ id: 'cohere/north-mini-code:free', name: 'North Mini Code' },
		{ id: 'z-ai/glm-5.2:free', name: 'GLM 5.2' },
		{ id: 'nvidia/nemotron-3.5-content-safety:free', name: 'Nemotron 3.5 Content Safety' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'Nemotron 3 Ultra' },
		{ id: 'minimax/minimax-m3:free', name: 'MiniMax M3' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni' },
		{ id: 'google/gemma-4-26b-a4b-it:free', name: 'Gemma 4 26B A4B' },
		{ id: 'google/gemma-4-31b-it:free', name: 'Gemma 4 31B' },
		{ id: 'minimax/minimax-m2.7:free', name: 'MiniMax M2.7' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b:free', name: 'Nemotron 3 Super' },
		{ id: 'openrouter/free', name: 'Free Models Router' },
	],
	"ovhcloud": [
		{ id: 'nvr-tts-en-us', name: 'Riva TTS English' },
		{ id: 'nvr-tts-de-de', name: 'Riva TTS German' },
		{ id: 'nvr-tts-es-es', name: 'Riva TTS Spanish' },
		{ id: 'nvr-tts-it-it', name: 'Riva TTS Italian' },
		{ id: 'qwen-guard-gen-06b', name: 'Qwen3Guard-Gen 0.6B' },
		{ id: 'qwen-guard-gen-8b', name: 'Qwen3Guard-Gen 8B' },
		{ id: 'stable-diffusion-xl', name: 'Stable Diffusion XL' },
	],
	"requesty": [
		{ id: 'poolside/laguna-m.1', name: 'laguna-m.1' },
		{ id: 'poolside/laguna-xs.2', name: 'laguna-xs.2' },
		{ id: 'novita/inclusionai/ling-3.0-tiny', name: 'ling-3.0-tiny' },
		{ id: 'google/gemma-4-31b-it', name: 'gemma-4-31b-it' },
		{ id: 'mistral/leanstral-1-5', name: 'leanstral-1-5' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b', name: 'nemotron-3-super-120b-a12b' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning', name: 'nemotron-3-nano-omni-30b-a3b-reasoning' },
		{ id: 'nvidia/nemotron-3-nano-30b-a3b', name: 'nemotron-3-nano-30b-a3b' },
		{ id: 'nvidia/nemotron-3.5-content-safety', name: 'nemotron-3.5-content-safety' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b', name: 'nemotron-3-ultra-550b-a55b' },
		{ id: 'nvidia/muse-glimmer-30b', name: 'muse-glimmer-30b' },
		{ id: 'nvidia/nemotron-3.5-lightning-30b-a3b', name: 'nemotron-3.5-lightning-30b-a3b' },
	],
	"wowrouter": [
		{ id: 'deepseek/deepseek-v4.1-flash-free', name: 'DeepSeek V4.1 Flash' },
		{ id: 'deepseek/deepseek-v4-1-flash-1017-free', name: 'DeepSeek V4.1 Flash 1017' },
		{ id: 'moonshotai/kimi-k3.1-pro:free', name: 'Kimi K3.1 Pro' },
		{ id: 'mistralai/mistral-large-4-0:free', name: 'Mistral Large 4' },
		{ id: 'fish-audio/s2.1-pro-free:free', name: 'S2.1 Pro Free' },
		{ id: 'fish-audio/s3-pro:free', name: 'S3 Pro' },
		{ id: 'recursive/flint-latest:free', name: 'Flint Latest' },
		{ id: 'thinkingmachines/inkling-2-mini:free', name: 'Inkling 2 Mini' },
		{ id: 'thinkingmachines/inkling-2-small:free', name: 'Inkling 2 Small' },
		{ id: 'liquid/lfm-3-1.7b:free', name: 'LFM3-1.7B' },
		{ id: 'meta/muse-ember-1.1:free', name: 'Muse Ember 1.1' },
		{ id: 'minimax/minimax-m3.1-flash:free', name: 'MiniMax M3.1 Flash' },
		{ id: 'nvidia/ising-calibration-1.5-31b:free', name: 'Ising Calibration 1.5 31B' },
		{ id: 'nvidia/llama-3.1-nemotron-safety-guard-8b-v3:free', name: 'Llama 3.1 Nemotron Safety Guard 8B v3' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni' },
		{ id: 'nvidia/nemotron-3.5-bolt-e4b:free', name: 'Nemotron 3.5 Bolt E4B' },
		{ id: 'nvidia/nemotron-3.5-content-safety:free', name: 'Nemotron 3.5 Content Safety' },
		{ id: 'nvidia/nemotron-3.5-embed-1b:free', name: 'Nemotron 3.5 Embed 1B' },
		{ id: 'nvidia/nemotron-3.5-embed-8b:free', name: 'Nemotron 3.5 Embed 8B' },
		{ id: 'nvidia/nemotron-3.5-rerank-8b:free', name: 'Nemotron 3.5 Rerank 8B' },
		{ id: 'nvidia/riva-translate-4b-instruct-v2:free', name: 'Riva Translate 4B Instruct v2' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning' },
		{ id: 'nvidia/nemotron-3.5-super-vl:free', name: 'Nemotron 3.5 Super VL' },
		{ id: 'poolside/laguna-xs-2.1:free', name: 'Laguna XS 2.1' },
		{ id: 'recursive/flint-v1.1:free', name: 'Flint 1.1' },
		{ id: 'openrouter/recursive-flint-latest:free', name: 'Flint Latest' },
		{ id: 'scaledown/toolcall:free', name: 'Toolcall' },
		{ id: 'stepfun/step-5:free', name: 'Step 5' },
		{ id: 'amazon/ergo-1.0:free', name: 'Amazon Ergo' },
		{ id: 'heygen/heygen-voice-1-turbo:free', name: 'HeyGen Voice Turbo' },
	],
	"vercel-ai-gateway": [
		{ id: 'openai/gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: 'openai/gpt-5.4-mini', name: 'GPT-5.4 Mini' },
		{ id: 'google/gemma-4-31b-it', name: 'Gemma 4 31B' },
		{ id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
		{ id: 'alibaba/qwen3.8-flash-next', name: 'Qwen 3.8 Flash Next' },
		{ id: 'zai/glm-5.3-flash', name: 'GLM 5.3 Flash' },
		{ id: 'moonshotai/kimi-k2.7-code', name: 'Kimi K2.7 Code' },
		{ id: 'minimax/minimax-m3', name: 'MiniMax M3' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b', name: 'Nemotron 3 Super' },
		{ id: 'meta/llama-4-maverick', name: 'Llama 4 Maverick' },
		{ id: 'spacexai/grok-4.6', name: 'Grok 4.6' },
		{ id: 'deepseek/deepseek-v3.2-thinking', name: 'DeepSeek V3.2 Thinking' },
	],
	"sambanova": [
		{ id: 'Meta-Llama-3.3-70B-Instruct', name: 'Llama 3.3 70B' },
		{ id: 'DeepSeek-V3.1', name: 'DeepSeek V3.1' },
		{ id: 'DeepSeek-V3.2', name: 'DeepSeek V3.2' },
		{ id: 'MiniMax-M2.7', name: 'MiniMax M2.7' },
		{ id: 'MiniMax-M3', name: 'MiniMax M3' },
		{ id: 'Gemma-4-31B', name: 'Gemma 4 31B' },
		{ id: 'gpt-oss-120b', name: 'GPT-OSS 120B' },
	],
	"siliconflow": [
		{ id: 'Qwen/Qwen3-8B', name: 'Qwen 3 8B' },
		{ id: 'Qwen/Qwen2.5-7B-Instruct', name: 'Qwen 2.5 7B' },
		{ id: 'THUDM/glm-4-9b-chat', name: 'GLM 4 9B' },
	],
	"zai": [
		{ id: 'glm-4.7-flash', name: 'GLM 4.7 Flash' },
		{ id: 'glm-4.5-flash', name: 'GLM 4.5 Flash' },
		{ id: 'glm-4.6-flash', name: 'GLM 4.6 Flash' },
		{ id: 'glm-4-flash', name: 'GLM 4 Flash' },
	],
}

function normalize(value: string): string {
	return value.toLowerCase().replace(/^@cf\//, '').replace(/:free$/, '')
}

function basename(id: string): string {
	return id.split('/').pop() ?? id
}

function looksRaw(name: string): boolean {
	if (!name) return true
	if (name === name.toLowerCase()) return true
	return !/\s/.test(name) && /[-_/]/.test(name)
}

/** Display name: GPT-OSS 120B, not gpt-oss-120b. API id stays on the row. */
export function prettyModelName(id: string, name = ''): string {
	const base = basename(normalize(id)).replace(/:free$/, '')
	if (/^gpt-oss(-120b|:120b)?$/.test(base)) return 'GPT-OSS 120B'
	if (/^gpt-oss(-20b|:20b)$/.test(base)) return 'GPT-OSS 20B'
	if (/gpt-oss/.test(base) && /safeguard/.test(base)) return 'GPT-OSS Safeguard 20B'
	if (base.startsWith('claude-')) return prettyClaude(base)
	const source = looksRaw(name) ? basename(id).replace(/:free$/i, '') : name
	return humanize(source)
}

function prettyClaude(base: string): string {
	const parts = base.replace(/^claude-/, '').split('-')
	const last = parts.at(-1) ?? ''
	const prev = parts.at(-2) ?? ''
	if (/^\d+$/.test(last) && /^\d+$/.test(prev)) {
		const family = parts
			.slice(0, -2)
			.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
			.join(' ')
		return `Claude ${family} ${prev}.${last}`
	}
	return `Claude ${humanize(parts.join(' '))}`
}

function humanize(raw: string): string {
	let text = basename(raw).replace(/:free$/i, '').replace(/:/g, '-')
	text = text.replace(/\bLFM(?=\d)/i, 'LFM ')
	text = text.replace(/([A-Za-z]*[a-z][A-Za-z]+)(\d)/g, '$1 $2')
	text = text.replace(/[-_]+/g, ' ')
	text = text.replace(/\s+/g, ' ').trim()
	text = text.replace(/\b\w/g, (char) => char.toUpperCase())
	return text
		.replace(/\bGpt Oss\b/g, 'GPT-OSS')
		.replace(/\bGpt\b/g, 'GPT')
		.replace(/\bGlm\b/g, 'GLM')
		.replace(/\bTts\b/g, 'TTS')
		.replace(/\bVl\b/g, 'VL')
		.replace(/\bMoe\b/g, 'MoE')
		.replace(/\bLfm\b/g, 'LFM')
		.replace(/\bXs\b/g, 'XS')
		.replace(/\bFp 8\b/g, 'FP8')
		.replace(/\bFp8\b/g, 'FP8')
		.replace(/\bBf16\b/g, 'BF16')
		.replace(/\bNvfp4\b/g, 'NVFP4')
		.replace(/\bDeepseek\b/g, 'DeepSeek')
		.replace(/\bMinimax\b/g, 'MiniMax')
		.replace(/\bNemotron\b/g, 'Nemotron')
		.replace(/(\d+(?:\.\d+)?)([KMG])?b\b/gi, (_, n, p) => `${n}${p ?? ''}B`)
		.replace(/\bInstruct\b/g, '')
		.replace(/\s+It$/i, '')
		.replace(/\b(\d) (\d)$/g, '$1.$2')
		.replace(/\s+/g, ' ')
		.trim()
}

export function vendorOf(id: string): VendorId | undefined {
	const n = id.toLowerCase()
	if (/(^|\/)(gemini|gemma|imagen)/.test(n) || n.startsWith('google/')) return 'google'
	if (/gpt-oss|openai\//.test(n)) return 'openai'
	if (/claude|anthropic/.test(n)) return 'anthropic'
	if (/qwen|dashscope/.test(n)) return 'alibaba'
	if (/llama|muse-glimmer|meta[-/]|meta-models|meta-llama/.test(n)) return 'meta'
	if (/nemotron|nvidia/.test(n)) return 'nvidia'
	if (/(mistral|mixtral|codestral|devstral|pixtral|magistral|open-mistral)/.test(n)) return 'mistral'
	if (/command-|c4ai-|cohere|north-mini|(^|\/)(embed-|rerank-)/.test(n)) return 'cohere'
	if (/glm|zai-org|zhipu|bigmodel/.test(n)) return 'zai'
	if (/kimi|moonshot/.test(n)) return 'moonshot'
	if (/deepseek/.test(n)) return 'deepseek'
	if (/laguna|poolside/.test(n)) return 'poolside'
	if (/minimax/.test(n)) return 'minimax'
	if (/ling-|inclusion/.test(n)) return 'inclusionai'
	if (/\blfm|liquid\//.test(n)) return 'liquid'
	if (/(^|\/)(yi-|01-ai)/.test(n)) return 'yi'
	if (/grok|xai|spacexai/.test(n)) return 'xai'
	if (/phi-|microsoft/.test(n)) return 'microsoft'
	if (/jamba|ai21/.test(n)) return 'ai21'
	if (/groq\//.test(n)) return 'groq'
	if (/ibm|granite/.test(n)) return 'ibm'
	if (/fuyu|adept/.test(n)) return 'adept'
	if (/dots/.test(n)) return 'dots'
	return undefined
}

const ALIASES: Array<[RegExp, string]> = [
	[/qwen3?\.?8-27b/, 'qwen-3-8-27b'],
	[/qwen3?\.?6-27b/, 'qwen-3-6-27b'],
	[/qwen3-30b-a3b/, 'qwen-3-30b-a3b'],
	[/qwen3\.5[:.-]397b/, 'qwen-3-5-397b'],
	[/qwen3\.8-flash-next/, 'qwen-3-8-flash-next'],
	[/qwen3\.7-plus/, 'qwen-3-7-plus'],
	[/qwen3-8b$/, 'qwen-3-8b'],
	[/gpt-oss-120b|gpt-oss:120b/, 'gpt-oss-120b'],
	[/^gpt-oss$/, 'gpt-oss-120b'],
	[/gpt-oss-20b|gpt-oss:20b/, 'gpt-oss-20b'],
	[/gpt-oss-safeguard-20b/, 'gpt-oss-safeguard'],
	[/gemma-?4[:.-]31b/, 'gemma-4-31b'],
	[/groq\/compound-mini/, 'groq-compound-mini'],
	[/groq\/compound$/, 'groq-compound'],
	[/llama-3[._-]3-70b|llama3\.3/, 'llama-3-3-70b'],
	[/deepseek-v4/, 'deepseek-v4'],
	[/deepseek-v3/, 'deepseek-v3'],
	[/deepseek-r1/, 'deepseek-r1'],
	[/gemini-3\.7-flash|gemini-3-flash(?!-lite)/, 'gemini-3-flash'],
	[/gemini-3\.5-flash-lite/, 'gemini-3-flash-lite'],
	[/nemotron-3-ultra|nemotron-3-super|nemotron-3-nano/, 'nemotron'],
	[/laguna/, 'laguna'],
	[/kimi-k[23]/, 'kimi-k2'],
	[/glm-5/, 'glm-5'],
	[/command-a/, 'command-a'],
	[/jamba/, 'jamba'],
	[/mistral-small|mistral-medium/, 'mistral-medium'],
	[/qwen2?\.?5-coder|qwen-coder|qwen3-coder/, 'qwen-coder'],
]

function withSlug(entry: CatalogModel): CatalogRow {
	const needle = normalize(entry.id)
	const exact = MODELS.find((model) => model.apiId && normalize(model.apiId) === needle)
	const slug = exact?.slug ?? ALIASES.find(([pattern]) => pattern.test(needle))?.[1]
	const model = slug ? MODEL_BY_SLUG.get(slug) : undefined
	return {
		id: entry.id,
		name: prettyModelName(entry.id, entry.name),
		slug,
		vendor: model?.vendor ?? vendorOf(entry.id)
	}
}

/** Full hosted catalogue, or the featured chips when the host has no fixed list. */
export function catalogFor(providerId: string, featured: CatalogModel[] = []): CatalogRow[] {
	const entries = PROVIDER_CATALOGS[providerId]
	if (entries?.length) return entries.map(withSlug)
	return featured.map(withSlug)
}

export interface HomepageChip {
	name: string
	slug?: string
	vendor?: VendorId
}

function pinRank(row: CatalogRow): number {
	if (row.slug === 'gpt-oss-120b' || /(^|\/)gpt-oss(-120b|:120b)?$/.test(normalize(row.id))) return 0
	if (row.slug === 'qwen-3-8-27b' || /qwen3\.8-27b/i.test(row.id)) return 1
	return 1000
}

/** Same models as the provider page, GPT-OSS 120B and Qwen 3.8 27B first. */
export function homepageChips(providerId: string, featured: CatalogModel[] = []): HomepageChip[] {
	return catalogFor(providerId, featured)
		.map((row, index) => ({ row, index, pin: pinRank(row) }))
		.sort((a, b) => a.pin - b.pin || a.index - b.index)
		.map(({ row }) => ({
			name: row.name,
			slug: row.slug,
			vendor: row.vendor
		}))
}

