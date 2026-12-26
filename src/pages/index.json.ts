/** P8-a: 生成本站自己的 DSH 插件索引（全量）
 *  全量约 9.3MB，逐请求从 DB 重建 TTFB 约 7s；进程内缓存 5 分钟（部署/重启即失效，DB 更新最迟 5 分钟后生效）。 */
import type { APIRoute } from "astro";
import { SITE_ORIGIN, fetchAllPlugins } from "../utils/site-data";
import { buildIndex } from "../utils/index-builder";
import { getCuratedCards } from "../utils/curation-data";

export const prerender = false;

const CACHE_TTL_MS = 5 * 60 * 1000;
let cache: { at: number; body: string } | null = null;

export const GET: APIRoute = async () => {
	const now = Date.now();
	if (!cache || now - cache.at > CACHE_TTL_MS) {
		const plugins = await fetchAllPlugins();
		const curation: Record<string, string | null> = {};
		for (const c of getCuratedCards()) curation[c.slug] = c.scene ?? null;
		cache = { at: now, body: JSON.stringify(buildIndex(plugins, SITE_ORIGIN, undefined, curation)) };
	}
	return new Response(cache.body, {
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
