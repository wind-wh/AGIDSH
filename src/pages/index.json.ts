/** P8-a: 生成本站自己的 DSH 插件索引（全量） */
import type { APIRoute } from "astro";
import { SITE_ORIGIN, fetchAllPlugins } from "../utils/site-data";
import { buildIndex } from "../utils/index-builder";
import { getCuratedCards } from "../utils/curation-data";

export const prerender = false;

export const GET: APIRoute = async () => {
	const plugins = await fetchAllPlugins();
	const curation: Record<string, string> = {};
	for (const c of getCuratedCards()) curation[c.slug] = c.scene;
	return new Response(JSON.stringify(buildIndex(plugins, SITE_ORIGIN, undefined, curation)), {
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
