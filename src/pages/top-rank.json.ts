/** P8-b: 精选 Top 200 索引（与全量共用结构，按星标取前 200） */
import type { APIRoute } from "astro";
import { SITE_ORIGIN, fetchAllPlugins } from "../utils/site-data";
import { buildTopRank } from "../utils/index-builder";

export const prerender = false;

export const GET: APIRoute = async () => {
	const plugins = await fetchAllPlugins();
	const data = buildTopRank(plugins, SITE_ORIGIN, 200);
	return new Response(JSON.stringify(data), {
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
