/**
 * 旧站 URL / 旧中文前缀 → 中文单语站（2026-12-24 起全站只有中文，路径不带语言前缀）的 301 重定向。
 * 指南旧地址迁移（16 号方案 §4、§10）：
 *  - 位于 /zh-CN 通用跳转之前，激活的 301 规则对 /dsharness-guide/* 与 /zh-CN/dsharness-guide/* 一跳直达新目标；
 *  - utm_* 查询串由 resolveLegacyGuide 透传，Location 不带 #hash；
 *  - 激活的 410 规则返回 410 Gone（带 noindex 说明页）；未激活规则一律不跳转。
 *
 * 其他覆盖：
 * 0. 旧中文前缀：/zh-CN、/zh-CN/* -> /*
 * 1. 文章 .html 后缀：/blog/{slug}.html -> /blog/{slug}/
 * 2. 旧插件三段路径：/plugins/{owner}/{name}/ -> /plugins/{owner}-{name}/
 * 3. 静态数据页：/kinds.html 等 -> 对应列表页
 */
import { defineMiddleware } from "astro:middleware";
import { warmupXsl } from "./lib/xsl/engine";
import { CATEGORY_TO_SCENE } from "./data/scenes";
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
	return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>页面已停止维护（410）| AGIDSH</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"></head><body style="background:#1e3a5f;color:#fff;font-family:system-ui,sans-serif;line-height:1.7;padding:3rem 1.5rem;max-width:720px;margin:0 auto"><h1>该旧页已停止维护（410 Gone）</h1><p>这篇旧版整理稿的内容已不再单独维护，部分信息已并入新版指南的对应主题页。</p><p><a style="color:#9ec5ff" href="/dsharness-guide/">返回 DeepSeek Harness 使用指南总览</a></p></body></html>`;
}

export const onRequest = defineMiddleware(async (context, next) => {
	const path = context.url.pathname;

	// 0a) 指南旧地址分波迁移：必须在 /zh-CN 通用跳转之前，保证一跳直达
	if (/^\/(zh-CN\/)?dsharness-guide(\/|$)/.test(path)) {
		const resolved = resolveLegacyGuide(path + context.url.search);
		if (resolved) {
			if (resolved.status === 301 && resolved.location) {
				return context.redirect(resolved.location, 301);
			}
			if (resolved.status === 410) {
				return new Response(gonePageHtml(), {
					status: 410,
					headers: {
						"Content-Type": "text/html; charset=utf-8",
						"X-Robots-Tag": "noindex, nofollow",
					},
				});
			}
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
