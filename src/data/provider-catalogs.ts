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
	"alibaba": [
		{ id: 'qwen4-max', name: 'Qwen 4 Max' },
		{ id: 'qwen3.8-max', name: 'Qwen 3.8 Max' },
		{ id: 'qwen3.8-flash', name: 'Qwen 3.8 Flash' },
		{ id: 'qwen3.6-flash', name: 'Qwen 3.6 Flash' },
		{ id: 'qwen3.6-flash-2026-04-16', name: 'Qwen 3.6 Flash 2026 04 16' },
		{ id: 'qwen3.8-omni-flash', name: 'Qwen 3.8 Omni Flash' },
		{ id: 'qwen3.5-omni-plus', name: 'Qwen 3.5 Omni Plus' },
		{ id: 'qwen3.8-omni-flash-realtime', name: 'Qwen 3.8 Omni Flash Realtime' },
		{ id: 'qwen3.5-omni-plus-realtime', name: 'Qwen 3.5 Omni Plus Realtime' },
		{ id: 'qwen-mt-plus', name: 'Qwen MT Plus' },
		{ id: 'qwen-mt-flash', name: 'Qwen MT Flash' },
		{ id: 'qwen-mt-lite', name: 'Qwen MT Lite' },
		{ id: 'qwen4-35b-a3b', name: 'Qwen 4 35b a3b' },
		{ id: 'qwen3.8-2.4t-a95b', name: 'Qwen 3.8 2.4t a95b' },
		{ id: 'qwen3.8-27b', name: 'Qwen 3.8 27b' },
		{ id: 'deepseek-v4-pro-0813', name: 'DeepSeek v4 Pro 0813' },
		{ id: 'qwen-image-3.5', name: 'Qwen Image 3.5' },
		{ id: 'qwen-image-3.0-pro', name: 'Qwen Image 3.0 Pro' },
		{ id: 'qwen-image-3.0', name: 'Qwen Image 3.0' },
		{ id: 'qwen-image-2.1-pro', name: 'Qwen Image 2.1 Pro' },
		{ id: 'qwen-image-2.1-turbo', name: 'Qwen Image 2.1 Turbo' },
		{ id: 'qwen-mt-image-2.0', name: 'Qwen MT Image 2.0' },
		{ id: 'wan2.7-image-pro', name: 'Wan 2.7 Image Pro' },
		{ id: 'wan2.7-image', name: 'Wan 2.7 Image' },
		{ id: 'wan3.0-video', name: 'Wan 3.0 Video' },
		{ id: 'qwen-audio-4-asr', name: 'Qwen Audio 4 ASR' },
		{ id: 'qwen-audio-3.1-asr-flash', name: 'Qwen Audio 3.1 ASR Flash' },
		{ id: 'qwen-audio-4-asr-streaming', name: 'Qwen Audio 4 ASR Streaming' },
		{ id: 'qwen-audio-3.1-asr-flash-streaming', name: 'Qwen Audio 3.1 ASR Flash Streaming' },
		{ id: 'qwen-audio-3.1-asr-flash-filetrans', name: 'Qwen Audio 3.1 ASR Flash Filetrans' },
		{ id: 'qwen-audio-3.1-asr-flash-message', name: 'Qwen Audio 3.1 ASR Flash Message' },
		{ id: 'fun-asr-flash-2026-06-15', name: 'Fun ASR Flash 2026 06 15' },
		{ id: 'fun-asr-realtime', name: 'Fun ASR Realtime' },
		{ id: 'qwen-audio-4-tts', name: 'Qwen Audio 4 TTS' },
		{ id: 'qwen-audio-3.1-tts-plus', name: 'Qwen Audio 3.1 TTS Plus' },
		{ id: 'qwen-audio-3.1-tts-flash', name: 'Qwen Audio 3.1 TTS Flash' },
		{ id: 'cosyvoice-v3-flash', name: 'CosyVoice v3 Flash' },
		{ id: 'qwen-audio-3.1-understanding', name: 'Qwen Audio 3.1 Understanding' },
		{ id: 'qwen-audio-3.1-tts-next', name: 'Qwen Audio 3.1 TTS Next' },
		{ id: 'qwen-audio-3.1-realtime-plus', name: 'Qwen Audio 3.1 Realtime Plus' },
		{ id: 'qwen-audio-3.1-realtime-flash', name: 'Qwen Audio 3.1 Realtime Flash' },
		{ id: 'qwen-audio-4-live', name: 'Qwen Audio 4 Live' },
		{ id: 'qwen-audio-3.1-live', name: 'Qwen Audio 3.1 Live' },
		{ id: 'qwen3.8-livetranslate-flash-realtime', name: 'Qwen 3.8 Livetranslate Flash Realtime' },
		{ id: 'qwen-voice-enrollment', name: 'Qwen Voice Enrollment' },
		{ id: 'tongyi-embedding-vision-plus', name: 'Tongyi Embedding Vision Plus' },
		{ id: 'tongyi-embedding-vision-flash', name: 'Tongyi Embedding Vision Flash' },
		{ id: 'qwen-plus-character', name: 'Qwen Plus Character' },
		{ id: 'qwen-flash-character', name: 'Qwen Flash Character' },
		{ id: 'qwen-plus-character-ja', name: 'Qwen Plus Character ja' },
		{ id: 'decision-model', name: 'Decision Model' },
	],
	"amd-radeon": [
		{ id: 'Hy4.1-flash', name: 'Hy4.1 Flash' },
		{ id: 'Muse-Glimmer-1.5-30B', name: 'Muse Glimmer 1.5 30B' },
		{ id: 'DeepSeek-V4.1-Flash', name: 'DeepSeek V4.1 Flash' },
		{ id: 'Qwen4-35B-A3B', name: 'Qwen4 35B A3B' },
		{ id: 'MiMo-V2.6-Flash', name: 'MiMo V2.6 Flash' },
		{ id: 'DeepSeek-V4-Flash', name: 'DeepSeek V4 Flash' },
		{ id: 'GLM-5.3-Flash', name: 'GLM-5.3 Flash' },
		{ id: 'Qwen3.8-Flash-Next', name: 'Qwen3.8 Flash Next' },
		{ id: 'ROCm-Handbook-27B', name: 'ROCm Handbook 27B' },
		{ id: 'Qwen3.8-27B', name: 'Qwen3.8 27B' },
		{ id: 'Gemma-4-31B-IT', name: 'Gemma 4 31B IT' },
		{ id: 'Qwen3-Embedding-8B', name: 'Qwen3 Embedding 8B' },
		{ id: 'Clef', name: 'Clef' },
		{ id: 'MiniCPM-V-4.7-35B-A3B', name: 'MiniCPM-V 4.7 35B A3B' },
		{ id: 'MiniCPM-V-4.7-1B', name: 'MiniCPM-V 4.7 1B' },
		{ id: 'MiniCPM5-2B', name: 'MiniCPM5 2B' },
	],
	"cerebras": [
		{ id: 'gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: 'qwen-3.8-27b', name: 'Qwen 3.8 27B' },
		{ id: 'inkling-2-small', name: 'Inkling 2 Small' },
	],
	"cloud-modelscope": [
		{ id: 'MedAIBase/AntAngelMed', name: 'AntAngelMed' },
		{ id: 'MiniMax/MiniMax-M1-80k', name: 'MiniMax M1' },
		{ id: 'MusePublic/Qwen-Image-Edit', name: 'Qwen Image Edit' },
		{ id: 'OpenGVLab/InternVL3_5-241B-A28B', name: 'InternVL 3.5' },
		{ id: 'PaddlePaddle/ERNIE-4.5-0.3B-PT', name: 'ERNIE 4.5 0.3B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-21B-A3B-PT', name: 'ERNIE 4.5 21B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-300B-A47B-PT', name: 'ERNIE 4.5 300B' },
		{ id: 'PaddlePaddle/ERNIE-4.5-VL-28B-A3B-PT', name: 'ERNIE 4.5 VL 28B' },
		{ id: 'Qwen/Qwen-Image-Edit', name: 'Qwen Image Edit' },
		{ id: 'Qwen/Qwen3.8-27B', name: 'Qwen 3.8 27B' },
		{ id: 'Qwen/Qwen3.8-Flash-Next', name: 'Qwen 3.8 Flash Next' },
		{ id: 'Qwen/Qwen4-35B-A3B', name: 'Qwen 4 35B' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S1', name: 'Intern S1' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S1-mini', name: 'Intern S1 Mini' },
		{ id: 'Shanghai_AI_Laboratory/Intern-S2-Preview', name: 'Intern S2' },
		{ id: 'XGenerationLab/XiYanSQL-QwenCoder-32B-2412', name: 'XiYanSQL 32B' },
		{ id: 'XGenerationLab/XiYanSQL-QwenCoder-32B-2504', name: 'XiYanSQL 32B 2504' },
		{ id: 'XingChen-AGI/Xing4.0-29B-A4B', name: 'Xing 4.0 29B' },
		{ id: 'XingChen-AGI/Xing4.0-29B-Intent', name: 'Xing 4.0 29B Intent' },
		{ id: 'XingChen-AGI/Xing4.1-Preview', name: 'Xing 4.1 Preview' },
		{ id: 'ZhipuAI/GLM-4.7-Flash', name: 'GLM 4.7 Flash' },
		{ id: 'deepseek-ai/DeepSeek-V4.1-Flash-1017', name: 'DeepSeek V4.1 Flash 1017' },
		{ id: 'deepseek-ai/DeepSeek-V4.1-Flash-1214', name: 'DeepSeek V4.1 Flash 1214' },
		{ id: 'early-access/EA-29B-A4B', name: 'EA 29B A4B' },
		{ id: 'meituan-longcat/LongCat-Flash-Lite', name: 'LongCat Flash Lite' },
		{ id: 'mistralai/Mistral-Large-Instruct-2407', name: 'Mistral Large' },
		{ id: 'nex-agi/Nex-N2.5-Pro', name: 'Nex N2.5 Pro' },
		{ id: 'nex-agi/Nex-N2.5-mini', name: 'Nex N2.5 mini' },
		{ id: 'opencompass/CompassJudger-1-32B-Instruct', name: 'CompassJudger 32B' },
	],
	"cloudflare-workers-ai": [
		{ id: '@cf/ai4bharat/indictrans2-en-indic-1B', name: 'IndicTrans2 1B' },
		{ id: '@cf/aisingapore/gemma-sea-lion-v4-27b-it', name: 'Gemma SEA-LION v4 27B' },
		{ id: '@cf/baai/bge-base-en-v1.5', name: 'BGE Base' },
		{ id: '@cf/baai/bge-large-en-v1.5', name: 'BGE Large' },
		{ id: '@cf/baai/bge-m3', name: 'BGE M3' },
		{ id: '@cf/baai/bge-reranker-base', name: 'BGE Reranker Base' },
		{ id: '@cf/baai/bge-reranker-base-v2', name: 'BGE Reranker Base v2' },
		{ id: '@cf/baai/bge-small-en-v1.5', name: 'BGE Small' },
		{ id: '@cf/black-forest-labs/flux-1-schnell', name: 'FLUX.1 Schnell' },
		{ id: '@cf/black-forest-labs/flux-2-dev', name: 'FLUX.2 Dev' },
		{ id: '@cf/black-forest-labs/flux-2-klein-4b', name: 'FLUX.2 Klein 4B' },
		{ id: '@cf/black-forest-labs/flux-2-klein-9b', name: 'FLUX.2 Klein 9B' },
		{ id: '@cf/cloudflare/clairic', name: 'Clairic' },
		{ id: '@cf/cloudflare/clairic-flash', name: 'Clairic Flash' },
		{ id: '@cf/cloudflare/clef', name: 'Clef' },
		{ id: '@cf/cloudflare/clef-2', name: 'Clef 2' },
		{ id: '@cf/cloudflare/clef-flash', name: 'Clef Flash' },
		{ id: '@cf/cloudflare/clef-omni', name: 'Clef Omni' },
		{ id: '@cf/daily-co/phonellm-mini-alpha-2', name: 'PhoneLLM Mini' },
		{ id: '@cf/deepgram/aura-1', name: 'Aura 1' },
		{ id: '@cf/deepgram/aura-2-en', name: 'Aura 2 English' },
		{ id: '@cf/deepgram/aura-2-es', name: 'Aura 2 Spanish' },
		{ id: '@cf/deepgram/flux', name: 'Deepgram Flux' },
		{ id: '@cf/deepgram/nova-3', name: 'Nova 3' },
		{ id: '@cf/google/embeddinggemma-2', name: 'EmbeddingGemma 2' },
		{ id: '@cf/google/gemma-4-26b-a4b-it', name: 'Gemma 4 26B' },
		{ id: '@cf/huggingface/distilbert-sst-2-int8', name: 'DistilBERT SST-2' },
		{ id: '@cf/ibm-granite/granite-4.0-h-micro', name: 'Granite 4.0 H Micro' },
		{ id: '@cf/leonardo/lucid-origin', name: 'Lucid Origin' },
		{ id: '@cf/leonardo/phoenix-1.0', name: 'Phoenix 1.0' },
		{ id: '@cf/meta/llama-3.2-11b-vision-instruct', name: 'Llama 3.2 11B Vision' },
		{ id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', name: 'Llama 3.3 70B' },
		{ id: '@cf/meta/llama-4-scout-17b-16e-instruct', name: 'Llama 4 Scout' },
		{ id: '@cf/meta/llama-guard-3-8b', name: 'Llama Guard 3 8B' },
		{ id: '@cf/meta/m2m100-1.2b', name: 'M2M100 1.2B' },
		{ id: '@cf/microsoft/resnet-50', name: 'ResNet-50' },
		{ id: '@cf/mistral/mistral-7b-instruct-v0.2-lora', name: 'Mistral 7B v0.2 LoRA' },
		{ id: '@cf/mistralai/mistral-small-3.1-24b-instruct', name: 'Mistral Small 3.1' },
		{ id: '@cf/moondream/moondream3.1-9B-A2B', name: 'Moondream 3.1' },
		{ id: '@cf/openai/gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: '@cf/openai/gpt-oss-20b', name: 'GPT-OSS 20B' },
		{ id: '@cf/openai/whisper', name: 'Whisper' },
		{ id: '@cf/openai/whisper-large-v3-turbo', name: 'Whisper Large V3 Turbo' },
		{ id: '@cf/pfnet/plamo-embedding-1b', name: 'PLaMo Embedding 1B' },
		{ id: '@cf/pipecat-ai/smart-turn-v2', name: 'Smart Turn v2' },
		{ id: '@cf/qwen/qwen2.5-coder-32b-instruct', name: 'Qwen 2.5 Coder 32B' },
		{ id: '@cf/qwen/qwen3-embedding-0.6b', name: 'Qwen 3 Embedding 0.6B' },
		{ id: '@cf/qwen/qwen3.8-27b', name: 'Qwen 3.8 27B' },
		{ id: '@cf/zai-org/glm-4.7-flash', name: 'GLM 4.7 Flash' },
	],
	"cohere": [
		{ id: 'command-a-plus-05-2026', name: 'Command A+' },
		{ id: 'command-a-03-2025', name: 'Command A' },
		{ id: 'command-a-reasoning-08-2025', name: 'Command A Reasoning' },
		{ id: 'command-a-vision-07-2025', name: 'Command A Vision' },
		{ id: 'command-a-translate-08-2025', name: 'Command A Translate' },
		{ id: 'command-r-plus-08-2024', name: 'Command R+' },
		{ id: 'command-r-08-2024', name: 'Command R' },
		{ id: 'command-r7b-12-2024', name: 'Command R7B' },
		{ id: 'north-mini-code-1.0', name: 'North Mini Code' },
		{ id: 'north-small-translate-1.0', name: 'North Small Translate' },
		{ id: 'embed-v5.0-pro', name: 'Embed 5 Pro' },
		{ id: 'embed-v5.0-fast', name: 'Embed 5 Fast' },
		{ id: 'embed-v4.0', name: 'Embed v4' },
		{ id: 'embed-english-v3.0', name: 'Embed English v3' },
		{ id: 'embed-english-light-v3.0', name: 'Embed English Light v3' },
		{ id: 'embed-multilingual-v3.0', name: 'Embed Multilingual v3' },
		{ id: 'embed-multilingual-light-v3.0', name: 'Embed Multilingual Light v3' },
		{ id: 'rerank-v5.0-pro', name: 'Rerank 5 Pro' },
		{ id: 'rerank-v5.0-fast', name: 'Rerank 5 Fast' },
		{ id: 'rerank-v4.0-pro', name: 'Rerank 4 Pro' },
		{ id: 'rerank-v4.0-fast', name: 'Rerank 4 Fast' },
		{ id: 'rerank-v3.5', name: 'Rerank v3.5' },
		{ id: 'rerank-english-v3.0', name: 'Rerank English v3' },
		{ id: 'rerank-multilingual-v3.0', name: 'Rerank Multilingual v3' },
		{ id: 'parse-v5.1', name: 'Parse 5.1' },
		{ id: 'cohere-transcribe-2.0', name: 'Transcribe 2' },
		{ id: 'cohere-transcribe-2.0-nano', name: 'Transcribe 2 Nano' },
		{ id: 'cohere-transcribe-03-2026', name: 'Transcribe' },
		{ id: 'cohere-transcribe-arabic-07-2026', name: 'Transcribe Arabic' },
		{ id: 'c4ai-aya-expanse-32b', name: 'Aya Expanse 32B' },
		{ id: 'c4ai-aya-vision-32b', name: 'Aya Vision 32B' },
		{ id: 'tiny-aya-global', name: 'Tiny Aya Global' },
		{ id: 'tiny-aya-earth', name: 'Tiny Aya Earth' },
		{ id: 'tiny-aya-fire', name: 'Tiny Aya Fire' },
		{ id: 'tiny-aya-water', name: 'Tiny Aya Water' },
	],
	"deepseek": [
		{ id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash' },
		{ id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
		{ id: 'deepseek-v4-flash-vision-exp', name: 'DeepSeek V4 Flash Vision' },
	],
	"google-ai-studio": [
		{ id: 'gemini-helium', name: 'Gemini Helium' },
		{ id: 'gemini-4-hydrogen', name: 'Gemini Hydrogen' },
		{ id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash' },
		{ id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash' },
		{ id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash-Lite' },
		{ id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash-Lite' },
		{ id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash Preview' },
		{ id: 'gemma-4-31b-it', name: 'Gemma 4 31B' },
		{ id: 'gemma-4-26b-a4b-it', name: 'Gemma 4 26B' },
		{ id: 'gemini-live-1', name: 'Gemini Live 1' },
		{ id: 'gemini-live-duplex-1', name: 'Gemini Live Duplex 1' },
		{ id: 'gemini-4-live', name: 'Gemini 4 Live' },
		{ id: 'gemini-4-live-translate', name: 'Gemini 4 Live Translate' },
		{ id: 'gemini-3.8-live', name: 'Gemini 3.8 Live' },
		{ id: 'gemini-3.8-live-extended-thinking', name: 'Gemini 3.8 Live Extended Thinking' },
		{ id: 'gemini-3.1-flash-live-preview', name: 'Gemini 3.1 Flash Live Preview' },
		{ id: 'gemini-3.5-live-translate-preview', name: 'Gemini 3.5 Live Translate' },
		{ id: 'gemini-transcribe-1', name: 'Gemini Transcribe 1' },
		{ id: 'gemini-transcribe-live-1', name: 'Gemini Transcribe Live 1' },
		{ id: 'gemini-3.5-transcribe', name: 'Gemini 3.5 Transcribe' },
		{ id: 'gemini-3.5-transcribe-live', name: 'Gemini 3.5 Transcribe Live' },
		{ id: 'gemini-3.8-flash-tts', name: 'Gemini 3.8 Flash TTS' },
		{ id: 'gemini-3.8-flash-lite-tts', name: 'Gemini 3.8 Flash-Lite TTS' },
		{ id: 'gemini-3.1-flash-tts-preview', name: 'Gemini 3.1 Flash TTS Preview' },
		{ id: 'gemini-decision-2', name: 'Gemini Decision 2' },
		{ id: 'gemini-decision-1', name: 'Gemini Decision 1' },
		{ id: 'gemini-embedding-2', name: 'Gemini Embedding 2' },
		{ id: 'gemini-embedding-001', name: 'Gemini Embedding 001' },
		{ id: 'gemini-robotics-er-2-preview', name: 'Gemini Robotics ER 2 Preview' },
		{ id: 'gemini-robotics-er-2-streaming-preview', name: 'Gemini Robotics ER 2 Streaming Preview' },
	],
	"groq": [
		{ id: 'openai/gpt-oss-120b', name: 'GPT-OSS 120B' },
		{ id: 'openai/gpt-oss-20b', name: 'GPT-OSS 20B' },
		{ id: 'openai/gpt-oss-safeguard-20b', name: 'GPT-OSS Safeguard 20B' },
		{ id: 'qwen/qwen3.8-27b', name: 'Qwen 3.8 27B' },
	],
	"kilo-code": [
		{ id: 'kilo-auto/free', name: 'Auto Free' },
		{ id: 'upstage/solar-mini-4-5-free', name: 'Solar Mini 4.5' },
		{ id: 'prime-intellect/intellect-4:free', name: 'INTELLECT-4' },
		{ id: '~recursive/flint-latest:free', name: 'Flint Latest' },
		{ id: 'recursive/flint-v1.1:free', name: 'Flint 1.1' },
		{ id: 'scaledown/toolcall:free', name: 'Toolcall' },
		{ id: 'liquid/lfm-3-1.7b:free', name: 'LFM3-1.7B' },
		{ id: 'particle-ai/particle-1:free', name: 'Particle-1' },
		{ id: 'nvidia/nemotron-3.5-super-vl:free', name: 'Nemotron 3.5 Super VL' },
		{ id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni' },
		{ id: 'openrouter/free', name: 'OpenRouter Free Models Router' },
		{ id: 'reflection/beam-contributor', name: 'Beam 1.0 Contributor' },
		{ id: 'stealth/glyph-cluster', name: 'Glyph Cluster' },
	],
	"nebius": [
		{ id: 'meta-llama/Llama-3.3-70B-Instruct', name: 'Llama 3.3 70B' },
	],
	"nvidia-nim": [
		{ id: 'fastino/gliner2-pii', name: 'GLiNER2 PII' },
		{ id: 'minimaxai/minimax-m3.1-flash', name: 'MiniMax M3.1 Flash' },
		{ id: 'moonshotai/kimi-k3.1-pro', name: 'Kimi K3.1 Pro' },
		{ id: 'nvidia/ising-calibration-1.5-31b', name: 'Ising Calibration 1.5 31B' },
		{ id: 'nvidia/llama-3.1-nemotron-safety-guard-8b-v3', name: 'Nemotron Safety Guard 8B v3' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning', name: 'Nemotron 3 Nano Omni' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3.5-bolt-e4b', name: 'Nemotron 3.5 Bolt E4B' },
		{ id: 'nvidia/nemotron-3.5-decision-8b', name: 'Nemotron 3.5 Decision 8B' },
		{ id: 'nvidia/nemotron-3.5-lightning-30b-a3b', name: 'Nemotron 3.5 Lightning' },
		{ id: 'nvidia/nemotron-3.5-super-vl-120b-a12b', name: 'Nemotron 3.5 Super VL' },
		{ id: 'nvidia/riva-translate-4b-instruct-v2', name: 'Riva Translate 4B v2' },
		{ id: 'perplexity-ai/pplx-decider-v1.3', name: 'Perplexity Decider v1.3' },
		{ id: 'poolside/laguna-xs-2.1', name: 'Laguna XS 2.1' },
		{ id: 'stepfun-ai/step-5-preview', name: 'Step 5 Preview' },
		{ id: 'thinkingmachines/inkling-2-mini', name: 'Inkling 2 Mini' },
		{ id: 'thinkingmachines/inkling-2-small', name: 'Inkling 2 Small' },
		{ id: 'z-ai/glm-5.3-flash', name: 'GLM 5.3 Flash' },
	],
	"openrouter": [
		{ id: 'openrouter/free', name: 'Free Models Router' },
		{ id: 'prime-intellect/intellect-4:free', name: 'INTELLECT-4' },
		{ id: 'recursive/flint-v1.1:free', name: 'Flint 1.1' },
		{ id: 'scaledown/toolcall:free', name: 'Toolcall' },
		{ id: 'fish-audio/transcribe-2-pro:free', name: 'Transcribe 2 Pro' },
		{ id: 'fish-audio/s3-pro:free', name: 'S3 Pro' },
		{ id: 'antdigital/lingdt-decision-fast-1.0:free', name: 'LingDT Decision Fast 1.0' },
		{ id: 'perplexity/pplx-decider-flash-v1.3:free', name: 'Decider Flash V1.3' },
		{ id: 'perplexity/pplx-decider-v1.3:free', name: 'Decider V1.3' },
		{ id: 'liquid/lfm-3-1.7b:free', name: 'LFM3-1.7B' },
		{ id: 'particle-ai/particle-1:free', name: 'Particle-1' },
		{ id: 'heygen/heygen-voice-1-turbo:free', name: 'HeyGen Voice Turbo' },
		{ id: 'nvidia/nemotron-3.5-super-vl:free', name: 'Nemotron 3.5 Super VL' },
		{ id: 'respan/span-01-lite:free', name: 'Span-01 Lite' },
		{ id: 'z-ai/glm-5.3:free', name: 'GLM 5.3' },
		{ id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning' },
		{ id: 'fish-audio/s2.1-pro-free:free', name: 'S2.1 Pro Free' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni' },
		{ id: 'google/gemma-4-26b-a4b-it:free', name: 'Gemma 4 26B A4B' },
		{ id: 'google/gemma-4-31b-it:free', name: 'Gemma 4 31B' },
	],
	"ovhcloud": [
		{ id: 'Olala-v1.0-mini-7A1B', name: 'Olala 1.0 mini' },
		{ id: 'Olala-v1.0-summarise', name: 'Olala 1.0 Summarise' },
		{ id: 'Olala-v1.0-translate', name: 'Olala 1.0 Translate' },
		{ id: 'nvr-tts-en-us', name: 'Riva TTS English' },
		{ id: 'nvr-tts-de-de', name: 'Riva TTS German' },
		{ id: 'nvr-tts-es-es', name: 'Riva TTS Spanish' },
		{ id: 'nvr-tts-it-it', name: 'Riva TTS Italian' },
		{ id: 'stable-diffusion-xl-base-v10', name: 'Stable Diffusion XL' },
	],
	"requesty": [
		{ id: 'nvidia/nemotron-3.5-lightning-30b-a3b', name: 'Nemotron 3.5 Lightning' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning', name: 'Nemotron 3 Nano Omni' },
		{ id: 'google/gemma-4-31b-it', name: 'Gemma 4 31B' },
	],
	"vaaya": [
		{ id: 'openai/gpt-oss-120b:free', name: 'GPT-OSS 120B' },
		{ id: 'deepseek/deepseek-v4.1-flash:free', name: 'DeepSeek V4.1 Flash' },
		{ id: 'google/gemma-4-26b-a4b-it:free', name: 'Gemma 4 26B' },
		{ id: 'openai/gpt-oss-20b:free', name: 'GPT-OSS 20B' },
		{ id: 'qwen/qwen3-embedding-8b:free', name: 'Qwen3 Embedding 8B' },
		{ id: 'hexgrad/kokoro-82m:free', name: 'Kokoro 82M' },
		{ id: 'openai/whisper-large-v3-turbo:free', name: 'Whisper Large v3 Turbo' },
	],
	"vercel-ai-gateway": [
		{ id: 'alibaba/qwen-3-14b', name: 'Qwen3-14B' },
		{ id: 'alibaba/qwen-3-30b', name: 'Qwen3-30B-A3B' },
		{ id: 'alibaba/qwen-3-32b', name: 'Qwen 3 32B' },
		{ id: 'alibaba/qwen3-coder-30b-a3b', name: 'Qwen 3 Coder 30B A3B Instruct' },
		{ id: 'alibaba/qwen3-coder-next', name: 'Qwen3 Coder Next' },
		{ id: 'alibaba/qwen3-next-80b-a3b-instruct', name: 'Qwen3 Next 80B A3B Instruct' },
		{ id: 'alibaba/qwen3-vl-instruct', name: 'Qwen3 VL 235B A22B Instruct' },
		{ id: 'alibaba/qwen3.5-flash', name: 'Qwen 3.5 Flash' },
		{ id: 'alibaba/qwen3.5-plus', name: 'Qwen 3.5 Plus' },
		{ id: 'alibaba/qwen3.6-27b', name: 'Qwen 3.6 27B' },
		{ id: 'alibaba/qwen3.6-35b-a3b', name: 'Qwen 3.6 35B A3B' },
		{ id: 'alibaba/qwen3.6-plus', name: 'Qwen 3.6 Plus' },
		{ id: 'alibaba/qwen3.7-flash', name: 'Qwen 3.7 Flash' },
		{ id: 'alibaba/qwen3.8-omni-flash', name: 'Qwen 3.8 Omni Flash' },
		{ id: 'alibaba/qwen4-35b-a3b', name: 'Qwen 4 35B A3B' },
		{ id: 'amazon/ergo-1.0', name: 'Ergo 1.0' },
		{ id: 'amazon/nova-2-lite', name: 'Nova 2 Lite' },
		{ id: 'amazon/nova-lite', name: 'Nova Lite' },
		{ id: 'amazon/nova-micro', name: 'Nova Micro' },
		{ id: 'amazon/nova-pro', name: 'Nova Pro' },
		{ id: 'bytedance/seed-2.1-turbo', name: 'Seed 2.1 Turbo' },
		{ id: 'callstack/apex', name: 'Apex' },
		{ id: 'cohere/command-a', name: 'Command A' },
		{ id: 'deepseek/deepseek-r1', name: 'DeepSeek-R1' },
		{ id: 'deepseek/deepseek-v3.1', name: 'DeepSeek V3.1' },
		{ id: 'deepseek/deepseek-v3.2-thinking', name: 'DeepSeek V3.2 Thinking' },
		{ id: 'deepseek/deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash' },
		{ id: 'deepseek/deepseek-v4.1-flash-1017', name: 'DeepSeek V4.1 Flash 1017' },
		{ id: 'deepseek/deepseek-v4.1-flash-1214', name: 'DeepSeek V4.1 Flash 1214' },
		{ id: 'elorian/glimpse', name: 'Glimpse' },
		{ id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
		{ id: 'google/gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash Lite' },
		{ id: 'google/gemma-4-26b-a4b-it', name: 'Gemma 4 26B A4B IT' },
		{ id: 'inclusionai/ling-3.0-flash', name: 'Ling 3.0 Flash' },
		{ id: 'inclusionai/ling-3.0-flash-fin', name: 'Ling 3.0 Flash Fin' },
		{ id: 'inclusionai/ling-3.0-flash-sante', name: 'Ling 3.0 Flash Sante' },
		{ id: 'inclusionai/ling-3.0-flash-vl', name: 'Ling 3.0 Flash VL' },
		{ id: 'inclusionai/ling-3.1-flash', name: 'Ling 3.1 Flash' },
		{ id: 'inclusionai/ling-3.1-flash-1019', name: 'Ling 3.1 Flash 1019' },
		{ id: 'inference-net/schematron-v2-small', name: 'Schematron V2 Small' },
		{ id: 'inference-net/schematron-v2-turbo', name: 'Schematron V2 Turbo' },
		{ id: 'interfaze/interfaze-beta', name: 'Interfaze Beta' },
		{ id: 'liquid/lfm2.5-24b-a2b', name: 'LFM2.5-24B-A2B' },
		{ id: 'meituan/longcat-2.5', name: 'LongCat 2.5' },
		{ id: 'meta/llama-3.1-70b', name: 'Llama 3.1 70B Instruct' },
		{ id: 'meta/llama-3.1-8b', name: 'Llama 3.1 8B Instruct' },
		{ id: 'meta/llama-3.3-70b', name: 'Llama 3.3 70B Instruct' },
		{ id: 'meta/llama-4-maverick', name: 'Llama 4 Maverick 17B Instruct' },
		{ id: 'meta/llama-4-scout', name: 'Llama 4 Scout 17B Instruct' },
		{ id: 'meta/llama-guard-4-12b', name: 'Llama Guard 4 12B' },
		{ id: 'meta/muse-ember', name: 'Muse Ember' },
		{ id: 'meta/muse-glimmer-1.5', name: 'Muse Glimmer 1.5' },
		{ id: 'meta/muse-spark-open', name: 'Muse Spark Open' },
		{ id: 'minimax/minimax-m2.1', name: 'MiniMax M2.1' },
		{ id: 'minimax/minimax-m2.5', name: 'MiniMax M2.5' },
		{ id: 'minimax/minimax-m3.1-flash', name: 'MiniMax-M3.1-Flash' },
		{ id: 'mistral/ministral-14b', name: 'Ministral 14B' },
		{ id: 'mistral/ministral-3b', name: 'Ministral 3B' },
		{ id: 'mistral/ministral-8b', name: 'Ministral 8B' },
		{ id: 'mistral/mistral-5-nano', name: 'Mistral 5 Nano' },
		{ id: 'mistral/mistral-large-3', name: 'Mistral Large 3' },
		{ id: 'mistral/mistral-medium-3.5', name: 'Mistral Medium Latest' },
		{ id: 'mistral/mistral-nemo', name: 'Mistral Nemo 12B' },
		{ id: 'mistral/mistral-small', name: 'Mistral Small' },
		{ id: 'mixedbread/toast-1', name: 'Toast 1' },
		{ id: 'morph/morph-v3-fast', name: 'Morph V3 Fast' },
		{ id: 'morph/morph-v3-large', name: 'Morph V3 Large' },
		{ id: 'nvidia/nemotron-3-super-120b-a12b', name: 'NVIDIA Nemotron 3 Super 120B A12B' },
		{ id: 'nvidia/nemotron-3-ultra-550b-a55b', name: 'Nemotron 3 Ultra' },
		{ id: 'nvidia/nemotron-3.5-lightning-free', name: 'Nemotron 3.5 Lightning Free' },
		{ id: 'nvidia/nemotron-3.5-super-vl', name: 'NVIDIA Nemotron 3.5 Super VL' },
		{ id: 'nvidia/nemotron-nano-12b-v2-vl', name: 'Nvidia Nemotron Nano 12B V2 VL' },
		{ id: 'nvidia/nemotron-nano-9b-v2', name: 'Nvidia Nemotron Nano 9B V2' },
		{ id: 'openai/gpt-4.1', name: 'GPT-4.1' },
		{ id: 'openai/gpt-4.1-fast', name: 'GPT-4.1 (Fast)' },
		{ id: 'openai/gpt-4.1-mini', name: 'GPT-4.1 mini' },
		{ id: 'openai/gpt-4.1-mini-fast', name: 'GPT-4.1 mini (Fast)' },
		{ id: 'openai/gpt-4.1-nano', name: 'GPT-4.1 nano' },
		{ id: 'openai/gpt-4o', name: 'GPT-4o' },
		{ id: 'openai/gpt-4o-fast', name: 'GPT-4o (Fast)' },
		{ id: 'openai/gpt-4o-mini', name: 'GPT-4o mini' },
		{ id: 'openai/gpt-4o-mini-fast', name: 'GPT-4o mini (Fast)' },
		{ id: 'openai/gpt-5', name: 'GPT-5' },
		{ id: 'openai/gpt-5-codex', name: 'GPT-5-Codex' },
		{ id: 'openai/gpt-5-mini', name: 'GPT-5 mini' },
		{ id: 'openai/gpt-5-nano', name: 'GPT-5 nano' },
		{ id: 'openai/gpt-5.1-codex', name: 'GPT-5.1-Codex' },
		{ id: 'openai/gpt-5.1-codex-max', name: 'GPT 5.1 Codex Max' },
		{ id: 'openai/gpt-5.1-codex-mini', name: 'GPT 5.1 Codex Mini' },
		{ id: 'openai/gpt-5.1-thinking', name: 'GPT 5.1 Thinking' },
		{ id: 'openai/gpt-5.1-thinking-fast', name: 'GPT 5.1 Thinking (Fast)' },
		{ id: 'openai/gpt-5.2', name: 'GPT 5.2' },
		{ id: 'openai/gpt-5.2-fast', name: 'GPT 5.2 (Fast)' },
		{ id: 'openai/gpt-5.4-nano', name: 'GPT 5.4 Nano' },
		{ id: 'openai/gpt-oss-120b', name: 'GPT OSS 120B' },
		{ id: 'openai/gpt-oss-20b', name: 'GPT OSS 20B' },
		{ id: 'openai/gpt-oss-safeguard-120b', name: 'GPT OSS Safeguard 120B' },
		{ id: 'openai/gpt-oss-safeguard-20b', name: 'GPT OSS Safeguard 20B' },
		{ id: 'openai/o3-mini', name: 'o3-mini' },
		{ id: 'paperinstruments/ultramarine-1-flash', name: 'Ultramarine 1 Flash' },
		{ id: 'perplexity/sonar', name: 'Sonar' },
		{ id: 'quiverai/arrow-2', name: 'Arrow 2' },
		{ id: 'quiverai/arrow-2-telos', name: 'Arrow 2 Telos' },
		{ id: 'quiverai/arrow-2.5', name: 'Arrow 2.5' },
		{ id: 'quiverai/arrow-2.5-telos', name: 'Arrow 2.5 Telos' },
		{ id: 'recursive/flint-v1.1', name: 'Flint v1.1' },
		{ id: 'reflection/beam-contributor', name: 'Beam 1.0 Contributor' },
		{ id: 'scaledown/scaledown-summarize-1', name: 'Summarize-1' },
		{ id: 'scaledown/toolcall', name: 'Toolcall' },
		{ id: 'stepfun/step-3.7-flash', name: 'Step 3.7 Flash' },
		{ id: 'tencent/hy-mt2-lite', name: 'Tencent Hy-MT2-Lite' },
		{ id: 'tencent/hy-mt2-plus', name: 'Tencent Hy-MT2-Plus' },
		{ id: 'tencent/hy-mt2-pro', name: 'Tencent Hy-MT2-Pro' },
		{ id: 'tencent/hy3', name: 'Tencent Hy3' },
		{ id: 'tencent/hy4-flash', name: 'Hy4 Flash' },
		{ id: 'tencent/hy4.1-flash', name: 'Tencent Hy4.1 Flash' },
		{ id: 'thinkingmachines/inkling-2-mini', name: 'Inkling 2 Mini' },
		{ id: 'thinkingmachines/inkling-2-small', name: 'Inkling 2 Small' },
		{ id: 'xiaomi/mimo-v2.6-flash', name: 'MiMo V2.6 Flash' },
		{ id: 'zai/glm-4.5', name: 'GLM 4.5' },
		{ id: 'zai/glm-4.5-air', name: 'GLM 4.5 Air' },
		{ id: 'zai/glm-4.5v', name: 'GLM 4.5V' },
		{ id: 'zai/glm-4.6', name: 'GLM 4.6' },
		{ id: 'zai/glm-4.7', name: 'GLM 4.7' },
		{ id: 'zai/glm-4.7-flash', name: 'GLM 4.7 Flash' },
		{ id: 'zai/glm-4.7-flashx', name: 'GLM 4.7 FlashX' },
		{ id: 'zai/glm-5v-turbo', name: 'GLM 5V Turbo' },
	],
	"siliconflow": [
		{ id: 'Qwen/Qwen3.5-4B', name: 'Qwen 3.5 4B' },
		{ id: 'Qwen/Qwen3-8B', name: 'Qwen 3 8B' },
		{ id: 'Qwen/Qwen2.5-7B-Instruct', name: 'Qwen 2.5 7B' },
		{ id: 'deepseek-ai/DeepSeek-R1-0528-Qwen3-8B', name: 'DeepSeek R1 0528 Qwen3 8B' },
		{ id: 'THUDM/GLM-Z1-9B-0414', name: 'GLM Z1 9B' },
		{ id: 'THUDM/GLM-4-9B-0414', name: 'GLM 4 9B 0414' },
		{ id: 'tencent/Hunyuan-MT-7B', name: 'Hunyuan MT 7B' },
		{ id: 'deepseek-ai/DeepSeek-OCR', name: 'DeepSeek OCR' },
		{ id: 'PaddlePaddle/PaddleOCR-VL-1.5', name: 'PaddleOCR VL 1.5' },
		{ id: 'BAAI/bge-m3', name: 'BGE M3' },
		{ id: 'BAAI/bge-large-en-v1.5', name: 'BGE Large EN' },
		{ id: 'BAAI/bge-large-zh-v1.5', name: 'BGE Large ZH' },
		{ id: 'BAAI/bge-reranker-v2-m3', name: 'BGE Reranker v2 M3' },
		{ id: 'FunAudioLLM/SenseVoiceSmall', name: 'SenseVoice Small' },
		{ id: 'Kwai-Kolors/Kolors', name: 'Kolors' },
	],
	"zai": [
		{ id: 'glm-4.7-flash', name: 'GLM 4.7 Flash' },
		{ id: 'glm-4.6v-flash', name: 'GLM 4.6V Flash' },
		{ id: 'glm-4.1v-thinking-flash', name: 'GLM 4.1V Thinking Flash' },
		{ id: 'glm-4-flash-250414', name: 'GLM 4 Flash' },
		{ id: 'cogview-3-flash', name: 'CogView 3 Flash' },
		{ id: 'cogvideox-flash', name: 'CogVideoX Flash' },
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
	[/llama-3[._-]3-70b|llama3\.3/, 'llama-3-3-70b'],
	[/deepseek-v4/, 'deepseek-v4'],
	[/deepseek-v3/, 'deepseek-v3'],
	[/deepseek-r1/, 'deepseek-r1'],
	[/gemini-3\.[78]-flash$/, 'gemini-3-flash'],
	[/gemini-3\.5-flash-lite/, 'gemini-3-flash-lite'],
	[/nemotron-3-ultra|nemotron-3-super|nemotron-3-nano/, 'nemotron'],
	[/laguna/, 'laguna'],
	[/kimi-k[23]/, 'kimi-k2'],
	[/glm-5/, 'glm-5'],
	[/command-a/, 'command-a'],
	[/mistral-small/, 'mistral-small'],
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
