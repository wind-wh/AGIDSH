/** 精选索引（与全量共用结构）：已发布精选，编辑序（场景 order → weight）；不再按 star 取前 200。 */
import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "../utils/site-data";
import { buildIndex } from "../utils/index-builder";
import { getCuratedCards } from "../utils/curation-data";

export const prerender = false;

export const GET: APIRoute = async () => {
	const cards = getCuratedCards();
	const curation: Record<string, string | null> = {};
	const entries = cards.map((c) => {
		curation[c.slug] = c.scene ?? null;
		return {
			slug: c.slug,
			title: c.title,
			description: c.oneLinerZh || c.description,
			repo: c.repo,
			owner: c.owner,
			stars: c.stars,
			license: c.license,
			pluginKind: c.kind,
			categories: c.categories,
			lastPush: c.lastPush,
			locale: "zh-CN",
		};
	});
	return new Response(JSON.stringify(buildIndex(entries, SITE_ORIGIN, undefined, curation)), {
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
