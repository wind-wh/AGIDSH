/**
 * 旧站 URL -> 新站 URL 的 301 重定向（Astro 原生 middleware）。
 *
 * 覆盖：
 * 1. 文章 .html 后缀：/blog/{slug}.html -> /blog/{slug}/
 * 2. 旧插件三段路径：/plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
 * 3. 静态数据页：/kinds.html 等 -> 对应列表页
 * 4. 旧列表页：/blog/index.html、/ai-news/index.html -> 列表页
 */
import { defineMiddleware } from "astro:middleware";
import { warmupXsl } from "./lib/xsl/engine";
import { CATEGORY_TO_SCENE } from "./data/scenes";

const STATIC_MAP: Record<string, string> = {
	"/about.html": "/",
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

	// 1) 静态页映射（含中文前缀）
	for (const [from, to] of Object.entries(STATIC_MAP)) {
		if (path === from) {
			return context.redirect(to, 301);
		}
		if (path === `/zh-CN${from}`) {
			return context.redirect(`/zh-CN${to}`, 301);
		}
	}

	// 2) 文章 .html -> 目录形式
	const article = path.match(/^\/(?:zh-CN\/)?(blog|ai-news)\/[^/]+\.html$/);
	if (article) {
		const prefix = path.startsWith("/zh-CN/") ? "/zh-CN" : "";
		return context.redirect(`${prefix}/${article[1]}/${path.split("/").pop()!.replace(/\.html$/, "")}/`, 301);
	}

	// 0) 主题参数：?theme=neo 立即写入 cookie，便于分享与预览
	const themeParam = context.url.searchParams.get("theme");
	if (themeParam === "neo" || themeParam === "y2k") {
		context.cookies.set("theme", themeParam, {
			path: "/",
			maxAge: 60 * 60 * 24 * 365,
			sameSite: "lax",
		});
	}

	// 2.5) 作者列表并入插件页（不再另起 /authors/）
	const authors = path.match(/^\/(zh-CN\/)?authors\/?$/);
	if (authors) {
		const prefix = authors[1] ?? "";
		return context.redirect(`/${prefix}plugins/?view=authors`, 301);
	}

	// 2.6) 插件页精选化：/picks、22 个旧分类、?cat= / ?page= / 非法 ?type= → 301
	{
		const clean = path.replace(/\/+$/, "") || "/";
		const zhPrefix = clean === "/zh-CN" || clean.startsWith("/zh-CN/");
		const prefix = zhPrefix ? "/zh-CN" : "";
		const rest = zhPrefix ? clean.slice(6) || "/" : clean;
		const portal = `${prefix}/plugins/`;
		if (rest === "/picks") return context.redirect(portal, 301);
		if (rest === "/decisions") return context.redirect(`${prefix}/dsharness-guide/`, 301);
		const cat = rest.match(/^\/category\/([^/]+)$/);
		if (cat) {
			const scene = CATEGORY_TO_SCENE[decodeURIComponent(cat[1])];
			return context.redirect(scene ? `${prefix}/plugins/scene/${scene}/` : portal, 301);
		}
		if (rest === "/plugins") {
			const sp = context.url.searchParams;
			const catParam = sp.get("cat");
			if (catParam) {
				const scene = CATEGORY_TO_SCENE[catParam];
				return context.redirect(scene ? `${prefix}/plugins/scene/${scene}/` : portal, 301);
			}
			if (sp.has("page")) return context.redirect(portal, 301);
			const typeParam = sp.get("type");
			if (typeParam && !(typeParam in CATEGORY_TO_SCENE)) return context.redirect(portal, 301);
		}
	}

	// 3) 旧插件三段路径 /plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
	//    注意排除 /plugins/scene/{slug}/（新场景页，两段路径）
	const plugin = path.match(/^\/(zh-CN\/)?plugins\/([^/]+)\/([^/]+)\/?$/);
	if (plugin && plugin[2] !== "scene") {
		const prefix = plugin[1] ?? "";
		return context.redirect(`/${prefix}plugins/${plugin[2]}-${plugin[3]}/`, 301);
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
