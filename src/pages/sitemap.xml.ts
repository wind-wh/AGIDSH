/** 动态生成 sitemap.xml —— 中文单语站；指南 URL 由已上线集合 + 未激活旧子页动态计算，不写死总数 */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_ORIGIN } from "../utils/site-data";
import { getCuratedCards } from "../utils/curation-data";
import { SCENES } from "../data/scenes";
import { getPublishedCodes } from "../lib/eval/repo";
import { artifactsForCode } from "../data/eval-artifacts";
import { chronicleForCode } from "../data/eval-chronicles";
import { PLAYS } from "../data/plays";
import { LEGACY_GUIDE_REDIRECTS } from "../data/guide/legacy-redirects";
import { ONLINE_NEW_URLS, ACTIVE_301_PATHS, ACTIVE_410_PATHS } from "../data/guide/registry";

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
	const today = new Date().toISOString().slice(0, 10);
	const urls: { loc: string; priority: string }[] = [];

	const statics = [
		["/", "1.0"],
		["/plugins/", "0.8"],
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
	for (const e of authors.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/authors/${(e as any).slug}/`, priority: "0.6" });
	for (const e of posts.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/blog/${(e as any).slug}/`, priority: "0.6" });
	for (const e of news.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/ai-news/${(e as any).slug}/`, priority: "0.5" });
	// 只收已发布精选：未入选兜底页 noindex，不进 sitemap
	for (const c of getCuratedCards()) {
		urls.push({ loc: `${SITE_ORIGIN}/plugins/${c.slug}/`, priority: "0.7" });
	}

	// 指南 URL 动态计算：已上线新 URL（总览 + 在线 hub + 在线叶子）+ 未激活 301 的旧子页（仍 200 自指 canonical）。
	// 激活的 301 / 410 源路径与未上线过渡卷根一律不进 sitemap。
	for (const u of ONLINE_NEW_URLS) {
		urls.push({ loc: `${SITE_ORIGIN}${u}`, priority: u === "/dsharness-guide/" ? "0.8" : "0.7" });
	}
	for (const r of LEGACY_GUIDE_REDIRECTS) {
		if (r.kind === "child" && !r.active) {
			urls.push({ loc: `${SITE_ORIGIN}${r.path}`, priority: "0.7" });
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

	// 防御：按 loc 去重，并剔除任何当前激活 301 / 410 的源路径
	const blocked = new Set<string>([...ACTIVE_301_PATHS, ...ACTIVE_410_PATHS]);
	const seen = new Set<string>();
	const dedup = urls.filter((u) => {
		if (seen.has(u.loc)) return false;
		const p = u.loc.startsWith(SITE_ORIGIN) ? u.loc.slice(SITE_ORIGIN.length).split("#")[0].split("?")[0] : "";
		if (p && blocked.has(p.endsWith("/") ? p : p + "/")) return false;
		seen.add(u.loc);
		return true;
	});

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${dedup.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
