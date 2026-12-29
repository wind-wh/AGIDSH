import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";
import { analyticsHub } from "em-analytics-hub";

export default defineConfig({
	output: "server",
	// 反向代理后让 Astro.url / canonical / hreflang / JSON-LD 使用真实外网源，而不是 localhost
	security: {
		allowedDomains: [
			{ hostname: "www.agidsh.com", protocol: "https" },
			{ hostname: "www.agidsh.com", protocol: "http" },
			{ hostname: "agidsh.com", protocol: "https" },
			{ hostname: "agidsh.com", protocol: "http" },
			{ hostname: "114.132.220.27", protocol: "http" },
			{ hostname: "127.0.0.1", protocol: "http" },
			{ hostname: "localhost", protocol: "http" },
		],
	},
	adapter: node({
		mode: "standalone",
	}),
	i18n: {
		defaultLocale: "zh-CN",
		locales: ["zh-CN"],
		routing: { prefixDefaultLocale: false },
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: sqlite({ url: "file:./data.db" }),
			storage: local({
				directory: "./uploads",
				baseUrl: "/_emdash/api/media/file",
			}),
			plugins: [analyticsHub(), { id: "agidsh-seo-schema", format: "native", entrypoint: new URL("./src/plugins/agidsh-seo-schema.ts", import.meta.url).pathname }],
		}),
	],
	devToolbar: { enabled: false },
});
