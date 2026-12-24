/** P7: 动态生成 sitemap.xml —— 中文单语站（2026-12-24 起），URL 由本地数据库产出 */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_ORIGIN } from "../utils/site-data";
import { getCuratedCards } from "../utils/curation-data";
import { SCENES } from "../data/scenes";
import { getPublishedCodes } from "../lib/eval/repo";
import { artifactsForCode } from "../data/eval-artifacts";
import { chronicleForCode } from "../data/eval-chronicles";
import { PLAYS } from "../data/plays";
import { VOLUMES, VOLUME_KEYS } from "../data/guide-volumes";

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
	const today = new Date().toISOString().slice(0, 10);
	const urls: { loc: string; priority: string }[] = [];

	const statics = [
		["/", "1.0"],
		["/plugins/", "0.8"],
		["/dsharness-guide/", "0.8"],
		["/dsh-plugin-index/", "0.7"],
		["/blog/", "0.6"],
		["/ai-news/", "0.6"],
		["/start/", "0.8"],
		["/troubleshooting/", "0.7"],
		["/releases/", "0.7"],
		["/inspect/", "0.6"],
		["/play/", "0.7"],
		["/evaluation/", "0.6"],
		["/about/", "0.4"],
		["/l0/", "0.7"],
		["/sitemap.xml", "0.5"],
	];
	for (const [p, priority] of statics) urls.push({ loc: SITE_ORIGIN + p, priority });
	for (const play of PLAYS) {
		urls.push({ loc: `${SITE_ORIGIN}/play/${play.slug}/`, priority: "0.6" });
	}

	const [authors, posts, news] = await Promise.all([
		getEmDashCollection("authors", { locale: "zh-CN", limit: 1000 }),
		getEmDashCollection("blog_posts", { locale: "zh-CN", limit: 1000 }),
		getEmDashCollection("ai_news", { locale: "zh-CN", limit: 1000 }),
	]);
	for (const e of authors.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/authors/${e.slug}/`, priority: "0.6" });
	for (const e of posts.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/blog/${e.slug}/`, priority: "0.6" });
	for (const e of news.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/ai-news/${e.slug}/`, priority: "0.5" });
	// 只收已发布精选（57 条 P0 → R-26b 后 72）：未入选兜底页 noindex，不进 sitemap
	for (const c of getCuratedCards()) {
		urls.push({ loc: `${SITE_ORIGIN}/plugins/${c.slug}/`, priority: "0.7" });
	}
	// 指南 8 卷全部子页（VOLUMES 单一数据源；仅收 200 且 canonical 自指的规范 URL，不含 302 卷根路径）
	for (const vk of VOLUME_KEYS) {
		for (const p of VOLUMES[vk].pages) {
			urls.push({ loc: `${SITE_ORIGIN}/dsharness-guide/${vk}/${p.slug}/`, priority: "0.7" });
		}
	}
	// 场景页（全部场景各 1 页）
	for (const s of SCENES) {
		urls.push({ loc: `${SITE_ORIGIN}/plugins/scene/${s.slug}/`, priority: "0.7" });
	}
	// 已发布且非 demo 的评测页（demo 永不进 sitemap）
	let evalCodes: string[] = [];
	try {
		evalCodes = getPublishedCodes();
	} catch {
		evalCodes = [];
	}
	for (const code of evalCodes) {
		urls.push({ loc: `${SITE_ORIGIN}/eval/${code}/`, priority: "0.5" });
		if (artifactsForCode(code).length > 0 || chronicleForCode(code)) {
			urls.push({ loc: `${SITE_ORIGIN}/eval/${code}/artifact/`, priority: "0.4" });
		}
	}

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
