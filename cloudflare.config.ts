import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "itsfree-ai",
		compatibilityDate: "2026-09-01",
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		assets: {
			notFoundHandling: "404-page",
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
