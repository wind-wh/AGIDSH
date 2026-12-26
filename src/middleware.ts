/**
 * 旧站 URL / 旧中文前缀 → 中文单语站（2026-12-24 起全站只有中文，路径不带语言前缀）的 301 重定向。
 * 指南旧地址（2026-12-25 决策）：旧文档站从未对外推送，全部 301 撤销、旧页下线，
 * /dsharness-guide/* 与 /zh-CN/dsharness-guide/* 的 63 个旧地址统一返回 410 Gone（带 noindex 说明页）；
 * 位于 /zh-CN 通用跳转之前，避免旧地址先 301 到新前缀再被误判。
 *
 * 分类体系 v1.3（2026-12-26）重定向：
 * - /category/<22 个旧标签>/ → /plugins/?c=<二级 slug>（other → /plugins/all/?cat=other）
 * - 7 个撤并 / 并入的旧场景：/plugins/scene/{coding,office,memory,model,safety,learn}/ → /plugins/c/<一级 slug>/
 *   /plugins/scene/image/ → /plugins/scene/visual/；6 个保留专区与 7 个专区 slug 原样放行
 * - 旧 ?cat= / ?type= / ?c=（L1）/ ?page= 兼容
 *
 * 其他覆盖：
 * 0. 旧中文前缀：/zh-CN、/zh-CN/* -> /*
 * 1. 文章 .html 后缀：/blog/{slug}.html -> /blog/{slug}/
 * 2. 旧插件三段路径：/plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
 * 3. 静态数据页：/kinds.html 等 -> 对应列表页
 */
import { defineMiddleware } from "astro:middleware";
import { warmupXsl } from "./lib/xsl/engine";
import {
	LEGACY_SCENE_DISPOSITIONS,
	L1_BY_CODE,
	TAXONOMY_FALLBACK,
	isL1Slug,
	isL2Slug,
	isZoneSlug,
	type LegacySceneSlug,
} from "./data/taxonomy";
import { resolveLegacyGuide } from "./data/guide/legacy-redirects";

const STATIC_MAP: Record<string, string> = {
	"/about.html": "/about/",
	"/kinds.html": "/plugins/",
	"/stats.html": "/",
	"/rankings.html": "/plugins/",
	"/dsh-plugin-index.html": "/plugins/",
	"/blog/index.html": "/blog/",
	"/ai-news/index.html": "/ai-news/",
	"/index.html": "/",
	"/blog/index/": "/blog/",
	"/ai-news/index/": "/ai-news/",
};

function gonePageHtml(): string {
	return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>页面已迁移 | AGIDSH</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"></head><body style="background:#1e3a5f;color:#fff;font-family:system-ui,sans-serif;line-height:1.7;padding:3rem 1.5rem;max-width:720px;margin:0 auto"><h1>这个页面已迁移到新位置</h1><p>这里的课程内容已经整理进 DeepSeek Harness 大讲堂，请从总览进入查找你要的章节。</p><p><a style="color:#9ec5ff" href="/dsharness-guide/">返回 DeepSeek Harness 大讲堂总览</a></p></body></html>`;
}

/** 旧入口（场景 slug）→ 新落点 URL；保留专区 / 未知返回 null */
function legacySceneTarget(slug: string): string | null {
	if (isZoneSlug(slug)) return null;
	const d = LEGACY_SCENE_DISPOSITIONS[slug as LegacySceneSlug];
	if (!d) return null;
	if (d.target.kind === "zone") return `/plugins/scene/${d.target.slug}/`;
	return `/plugins/c/${L1_BY_CODE[d.target.code].slug}/`;
}

/** 旧 ?cat= 参数 → 新 URL；未识别返回 null */
function legacyCatTarget(raw: string): string | null {
	if (isL2Slug(raw)) return `/plugins/?c=${encodeURIComponent(raw)}`;
	if (raw === TAXONOMY_FALLBACK.slug) return `/plugins/all/?cat=${TAXONOMY_FALLBACK.slug}`;
	if (isL1Slug(raw)) return `/plugins/c/${raw}/`;
	if (raw in LEGACY_SCENE_DISPOSITIONS) return legacySceneTarget(raw);
	return null;
}

export const onRequest = defineMiddleware(async (context, next) => {
	const path = context.url.pathname;

	// 0a) 指南旧地址统一下线：必须在 /zh-CN 通用跳转之前，旧地址全部 410 Gone
	if (/^\/(zh-CN\/)?dsharness-guide(\/|$)/.test(path)) {
		const resolved = resolveLegacyGuide(path + context.url.search);
		if (resolved && resolved.status === 410) {
			return new Response(gonePageHtml(), {
				status: 410,
				headers: {
					"Content-Type": "text/html; charset=utf-8",
					"X-Robots-Tag": "noindex, nofollow",
				},
			});
		}
	}

	// 0) 旧中文前缀 /zh-CN/* -> 根路径 301（保留查询串）
	if (path === "/zh-CN" || path.startsWith("/zh-CN/")) {
		const rest = path.slice(6) || "/";
		return context.redirect(rest + context.url.search, 301);
	}

	// 1) 静态页映射
	const staticTo = STATIC_MAP[path];
	if (staticTo) {
		return context.redirect(staticTo + context.url.search, 301);
	}

	// 2) 文章 .html -> 目录形式
	const article = path.match(/^\/(blog|ai-news)\/[^/]+\.html$/);
	if (article) {
		return context.redirect(`/${article[1]}/${path.split("/").pop()!.replace(/\.html$/, "")}/`, 301);
	}

	// 主题参数：?theme=neo 立即写入 cookie，便于分享与预览
	const themeParam = context.url.searchParams.get("theme");
	if (themeParam === "neo" || themeParam === "y2k") {
		context.cookies.set("theme", themeParam, {
			path: "/",
			maxAge: 60 * 60 * 24 * 365,
			sameSite: "lax",
		});
	}

	// 2.5) 作者列表并入插件页（不再另起 /authors/）
	if (/^\/authors\/?$/.test(path)) {
		return context.redirect("/plugins/?view=authors", 301);
	}

	// 2.6) 分类体系 v1.3 旧入口 301
	{
		const clean = path.replace(/\/+$/, "") || "/";
		const portal = "/plugins/";

		if (clean === "/picks") return context.redirect(portal, 301);
		if (clean === "/decisions") return context.redirect("/dsharness-guide/", 301);

		// 22 个旧 /category/<slug>/ → 二级筛选项（other → 全库目录 other 筛选）
		const cat = clean.match(/^\/category\/([^/]+)$/);
		if (cat) {
			const slug = decodeURIComponent(cat[1]);
			if (isL2Slug(slug)) return context.redirect(`/plugins/?c=${encodeURIComponent(slug)}`, 301);
			if (slug === TAXONOMY_FALLBACK.slug) return context.redirect(`/plugins/all/?cat=${TAXONOMY_FALLBACK.slug}`, 301);
			return context.redirect(portal, 301);
		}

		// 7 个撤并 / 并入的旧场景 URL
		const scene = clean.match(/^\/plugins\/scene\/([^/]+)$/);
		if (scene) {
			const slug = decodeURIComponent(scene[1]);
			const target = legacySceneTarget(slug);
			if (target) return context.redirect(target, 301);
		}

		// /plugins/c/<slug> 只允许一级类目 slug（其它 → 门户）
		const l1 = clean.match(/^\/plugins\/c\/([^/]+)$/);
		if (l1) {
			const slug = decodeURIComponent(l1[1]);
			if (!isL1Slug(slug)) return context.redirect(portal, 301);
		}

		if (clean === "/plugins") {
			const sp = context.url.searchParams;
			const catParam = sp.get("cat");
			if (catParam) {
				return context.redirect(legacyCatTarget(catParam) || portal, 301);
			}
			if (sp.has("page")) return context.redirect(portal, 301);
			const typeParam = sp.get("type");
			if (typeParam && !isL2Slug(typeParam)) {
				if (typeParam === TAXONOMY_FALLBACK.slug) return context.redirect(`/plugins/all/?cat=${TAXONOMY_FALLBACK.slug}`, 301);
				return context.redirect(portal, 301);
			}
			const cParam = sp.get("c");
			if (cParam && !isL2Slug(cParam)) {
				// ?c=<一级 slug> → 一级类目页；其余非法值 → 门户
				if (isL1Slug(cParam)) return context.redirect(`/plugins/c/${cParam}/`, 301);
				if (cParam === TAXONOMY_FALLBACK.slug) return context.redirect(`/plugins/all/?cat=${TAXONOMY_FALLBACK.slug}`, 301);
				return context.redirect(portal, 301);
			}
		}
	}

	// 3) 旧插件三段路径 /plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
	//    注意排除 /plugins/scene/{slug}/ 与 /plugins/c/{l1}/（路由前缀，非 owner）
	const plugin = path.match(/^\/plugins\/([^/]+)\/([^/]+)\/?$/);
	if (plugin && plugin[1] !== "scene" && plugin[1] !== "c") {
		return context.redirect(`/plugins/${plugin[1]}-${plugin[2]}/`, 301);
	}

	const res = await next();
	// 启动预热（每个进程只做一次）：首个页面响应返回后，在后台把 BM25 索引建好
	const g = globalThis as any;
	if (!g.__agidshXslWarmScheduled) {
		g.__agidshXslWarmScheduled = true;
		setTimeout(() => {
			try {
				warmupXsl();
			} catch {}
		}, 800);
	}
	return res;
});