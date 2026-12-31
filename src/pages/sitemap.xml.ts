/** 动态生成 sitemap.xml —— 中文单语站；指南 URL 仅含已上线 43 个新 URL，旧地址全部下线不入表 */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_ORIGIN } from "../utils/site-data";
import { getGuidePluginSlugs } from "../utils/guide-index";
import { SCENES } from "../data/scenes";
import { getPublishedCodes } from "../lib/eval/repo";
import { artifactsForCode } from "../data/eval-artifacts";
import { chronicleForCode } from "../data/eval-chronicles";
import { PLAYS } from "../data/plays";
import { LEGACY_GUIDE_ALL_PATHS } from "../data/guide/legacy-redirects";
import { ONLINE_NEW_URLS } from "../data/guide/registry";
import { TAXONOMY_L2, TAXONOMY_FALLBACK } from "../data/taxonomy";

export const prerender = false;

/** 动态条数（当前约 1.1 万条）生成一次约 0.8-1.5s，进程内缓存 5 分钟（跨天自动失效），nginx 侧再缓存 5 分钟。 */
const CACHE_TTL_MS = 5 * 60 * 1000;
let cache: { at: number; day: string; body: string } | null = null;
const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
	const today = new Date().toISOString().slice(0, 10);
	const now = Date.now();
	if (cache && cache.day === today && now - cache.at < CACHE_TTL_MS) {
		return new Response(cache.body, { headers: XML_HEADERS });
	}
	const urls: { loc: string; priority: string; lastmod?: string }[] = [];

	const statics = [
		["/", "1.0"],
		["/plugins/", "0.8"],
		["/dsh-plugin-index/", "0.7"],
		["/blog/", "0.7"],
		["/trace/", "0.7"],
		["/start/", "0.8"],
		["/troubleshooting/", "0.7"],
		["/releases/", "0.7"],
		["/upgrade-guide/", "0.6"],
		["/inspect/", "0.6"],
		["/play/", "0.7"],
		["/evaluation/", "0.6"],
		["/about/", "0.4"],
		["/l0/", "0.7"],
		["/l0plus/", "0.6"],
		["/plugins/all/", "0.8"],
	];
	for (const [p, priority] of statics) urls.push({ loc: SITE_ORIGIN + p, priority });
	// D4-B：21 个二级类目 + other 共 22 个可索引落地页（priority 0.7）
	for (const l of TAXONOMY_L2) urls.push({ loc: `${SITE_ORIGIN}/plugins/category/${l.slug}/`, priority: "0.7" });
	urls.push({ loc: `${SITE_ORIGIN}/plugins/category/${TAXONOMY_FALLBACK.slug}/`, priority: "0.7" });
	for (const play of PLAYS) {
		urls.push({ loc: `${SITE_ORIGIN}/play/${play.slug}/`, priority: "0.6" });
	}
	const [, posts, news] = await Promise.all([
		getEmDashCollection("authors", { locale: "zh-CN", limit: 1000 }),
		getEmDashCollection("blog_posts", { locale: "zh-CN", limit: 1000 }),
		getEmDashCollection("ai_news", { locale: "zh-CN", limit: 1000 }),
	]);
	// 作者页不进 sitemap（华哥定）：作者档案是聚合视图，插件详情页才是内容主体。
	// 作者页另带 noindex,follow，避免移出 sitemap 后仍被搜索引擎索引。
	const realDate = (e: any) => {
		// V1.60.0：emdash 内容条目的真实发布日落在 e.data.publishedAt；e.data.updatedAt 为批量导入时间，不代表页面修订，故不采用。
		const d0 = e?.data || e || {};
		const raw = d0.dateModified || d0.datePublished || d0.publishedAt || e?.publishedAt;
		const d = raw ? new Date(raw) : null;
		return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : undefined;
	};
	for (const e of posts.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/blog/${(e as any).slug}/`, priority: "0.6", lastmod: realDate(e) });
	for (const e of news.entries ?? []) urls.push({ loc: `${SITE_ORIGIN}/ai-news/${(e as any).slug}/`, priority: "0.5", lastmod: realDate(e) });
	// 插件详情页：收录全部「有完整 AI 导读」的已发布插件（≥2 个导读小节标题）。
	// 判定口径与详情页 robots 完全一致（src/utils/guide-index.ts），凡入表者页面必可索引。
	for (const slug of getGuidePluginSlugs()) {
		urls.push({ loc: `${SITE_ORIGIN}/plugins/${slug}/`, priority: "0.6" });
	}

	// 指南 URL：仅已上线 43 个新 URL（总览 + 在线 hub + 在线叶子）；旧地址全部 410 下线，绝不可入 sitemap。
	for (const u of ONLINE_NEW_URLS) {
		urls.push({ loc: `${SITE_ORIGIN}${u}`, priority: u === "/dsharness-guide/" ? "0.8" : "0.7" });
	}

	// 一级类目页已于 V1.42.0 下线（301 到 /plugins/all/），不入 sitemap；二级类目落地页见上方静态表
	// 专区页（7 个上线专区：6 个保留改版 + 1 个新建 OPC；撤并旧场景 URL 不入表）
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

	// 防御：按 loc 去重，并剔除任何旧文档地址
	const blocked = new Set<string>(LEGACY_GUIDE_ALL_PATHS);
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
${dedup.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`;
	cache = { at: now, day: today, body: xml };
	return new Response(xml, { headers: XML_HEADERS });
};
