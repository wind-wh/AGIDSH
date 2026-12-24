/** /feed.xml：RSS 2.0（最新博客 + 快讯，按日期倒序取 60 条；页脚「RSS 订阅」入口） */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_ORIGIN } from "../utils/site-data";

export const prerender = false;

const esc = (s: unknown) =>
	String(s ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const rfc822 = (v: unknown) => {
	const d = new Date(String(v ?? ""));
	return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
};

export const GET: APIRoute = async () => {
	const [posts, news] = await Promise.all([
		getEmDashCollection("blog_posts", { locale: "zh-CN", limit: 200 }),
		getEmDashCollection("ai_news", { locale: "zh-CN", limit: 200 }),
	]);
	type Item = { title: string; link: string; desc: string; date: string; cat: string };
	const items: Item[] = [];
	for (const e of (posts.entries ?? []) as any[]) {
		const d = e.data ?? {};
		items.push({
			title: String(d.title ?? e.slug ?? ""),
			link: `${SITE_ORIGIN}/blog/${e.slug}/`,
			desc: String(d.excerpt ?? ""),
			date: String(d.source_date || d.published_at || e.updatedAt || ""),
			cat: "博客",
		});
	}
	for (const e of (news.entries ?? []) as any[]) {
		const d = e.data ?? {};
		items.push({
			title: String(d.title ?? e.slug ?? ""),
			link: `${SITE_ORIGIN}/ai-news/${e.slug}/`,
			desc: String(d.excerpt ?? ""),
			date: String(d.source_date || d.published_at || e.updatedAt || ""),
			cat: "快讯",
		});
	}
	items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	const top = items.filter((x) => x.title && x.link).slice(0, 60);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>AGI DSH · 探索者</title>
  <link>${SITE_ORIGIN}/</link>
  <description>面向中文用户的 DeepSeek Harness 社区资料站：插件场景门户、L0 静态体检、TRACE-DSH 实测报告与排错手册。</description>
  <language>zh-CN</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${SITE_ORIGIN}/feed.xml" rel="self" type="application/rss+xml" />
${top
	.map(
		(it) => `  <item>
    <title>${esc(it.title)}</title>
    <link>${it.link}</link>
    <guid isPermaLink="true">${it.link}</guid>
    <category>${it.cat}</category>
    <pubDate>${rfc822(it.date)}</pubDate>
    <description>${esc(it.desc)}</description>
  </item>`,
	)
	.join("\n")}
</channel>
</rss>
`;
	return new Response(xml, {
		headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=1800" },
	});
};
