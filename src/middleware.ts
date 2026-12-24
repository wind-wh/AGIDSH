/**
 * 旧站 URL / 旧中文前缀 → 中文单语站（2026-12-24 起全站只有中文，路径不带语言前缀）的 301 重定向。
 *
 * 覆盖：
 * 0. 旧中文前缀：/zh-CN、/zh-CN/* -> /*（保留查询串）
 * 1. 文章 .html 后缀：/blog/{slug}.html -> /blog/{slug}/
 * 2. 旧插件三段路径：/plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
 * 3. 静态数据页：/kinds.html 等 -> 对应列表页
 * 4. 旧列表页：/blog/index.html、/ai-news/index.html -> 列表页
 */
import { defineMiddleware } from "astro:middleware";
import { warmupXsl } from "./lib/xsl/engine";
import { CATEGORY_TO_SCENE } from "./data/scenes";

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

export const onRequest = defineMiddleware(async (context, next) => {
	const path = context.url.pathname;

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

	// 2.6) 插件页精选化：/picks、22 个旧分类、?cat= / ?page= / 非法 ?type= → 301
	{
		const clean = path.replace(/\/+$/, "") || "/";
		const portal = "/plugins/";
		if (clean === "/picks") return context.redirect(portal, 301);
		if (clean === "/decisions") return context.redirect("/dsharness-guide/", 301);
		const cat = clean.match(/^\/category\/([^/]+)$/);
		if (cat) {
			const scene = CATEGORY_TO_SCENE[decodeURIComponent(cat[1])];
			return context.redirect(scene ? `/plugins/scene/${scene}/` : portal, 301);
		}
		if (clean === "/plugins") {
			const sp = context.url.searchParams;
			const catParam = sp.get("cat");
			if (catParam) {
				const scene = CATEGORY_TO_SCENE[catParam];
				return context.redirect(scene ? `/plugins/scene/${scene}/` : portal, 301);
			}
			if (sp.has("page")) return context.redirect(portal, 301);
			const typeParam = sp.get("type");
			if (typeParam && !(typeParam in CATEGORY_TO_SCENE)) return context.redirect(portal, 301);
		}
	}

	// 3) 旧插件三段路径 /plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
	//    注意排除 /plugins/scene/{slug}/（场景页，两段路径）
	const plugin = path.match(/^\/plugins\/([^/]+)\/([^/]+)\/?$/);
	if (plugin && plugin[1] !== "scene") {
		return context.redirect(`/plugins/${plugin[1]}-${plugin[2]}/`, 301);
	}

	const res = await next();
	// 启动预热（每个进程只做一次）：首个页面响应返回后，在后台把 BM25 索引建好，
	// 第一位访客点开小深蓝时就不用再等冷启动建索引（生产约 3~7 秒）。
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
