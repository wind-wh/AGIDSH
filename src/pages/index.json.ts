/** P8-a: 生成本站自己的 DSH 插件索引（全量） */
import type { APIRoute } from "astro";
import { SITE_ORIGIN, fetchAllPlugins } from "../utils/site-data";
import { buildIndex } from "../utils/index-builder";

export const prerender = false;

export const GET: APIRoute = async () => {
	const plugins = await fetchAllPlugins();
	return new Response(JSON.stringify(buildIndex(plugins, SITE_ORIGIN)), {
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
