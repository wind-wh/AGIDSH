/** /feed.xml：RSS 2.0（最新博客 + 快讯 + 玩法专栏，按日期倒序取 60 条；页脚「RSS 订阅」入口） */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { SITE_ORIGIN } from "../utils/site-data";
import { COLUMN_MAP } from "../data/columns";
import { PLAYS } from "../data/plays";

export const prerender = false;

const esc = (s: unknown) =>
	String(s ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const rfc822 = (v: unknown): string => {
	const d = new Date(String(v ?? ""));
	return Number.isNaN(d.getTime()) ? "" : d.toUTCString();
};

export const GET: APIRoute = async () => {
	const orderBy = { source_date: "desc" } as const;
	const [posts, news] = await Promise.all([
		getEmDashCollection("blog_posts", { locale: "zh-CN", orderBy, limit: 200 }),
		getEmDashCollection("ai_news", { locale: "zh-CN", orderBy, limit: 200 }),
	]);
	type Item = { title: string; link: string; desc: string; pubDate: string; stamp: number; cat: string };
	const items: Item[] = [];
	for (const [entries, prefix] of [
		[(posts.entries ?? []) as any[], "/blog/"],
		[(news.entries ?? []) as any[], "/ai-news/"],
	] as const) {
		for (const e of entries) {
			const d = e.data ?? {};
			const rawDate = d.source_date || e.publishedAt || e.published_at || e.updatedAt || e.createdAt || "";
			const pd = rfc822(rawDate);
			if (!pd) continue;
			items.push({
				title: String(d.title ?? e.slug ?? ""),
				link: `${SITE_ORIGIN}${prefix}${e.slug}/`,
				desc: String(d.excerpt ?? ""),
				pubDate: pd,
				stamp: new Date(pd).getTime(),
				cat: COLUMN_MAP[String(d.column ?? "")]?.name ?? (prefix === "/ai-news/" ? "版本与升级" : "资料编年"),
			});
		}
	}
	for (const p of PLAYS) {
		const pd = rfc822(p.date);
		if (!pd) continue;
		items.push({
			title: String(p.title?.zh ?? p.slug),
			link: `${SITE_ORIGIN}/play/${p.slug}/`,
			desc: String(p.subtitle?.zh ?? ""),
			pubDate: pd,
			stamp: new Date(pd).getTime(),
			cat: COLUMN_MAP.play.name,
		});
	}
	items.sort((a, b) => b.stamp - a.stamp);
	const top = items.filter((x) => x.title && x.link).slice(0, 60);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>AGI DSH · 探索者</title>
  <link>${SITE_ORIGIN}/</link>
  <description>面向中文用户的 DeepSeek Harness 社区资料站：版本条目整理、热点话题汇总、TRACE-DSH 实测记实、排错现场与玩法实验。</description>
  <language>zh-CN</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${SITE_ORIGIN}/feed.xml" rel="self" type="application/rss+xml" />
${top
	.map(
		(it) => `  <item>
    <title>${esc(it.title)}</title>
    <link>${it.link}</link>
    <guid isPermaLink="true">${it.link}</guid>
    <category>${esc(it.cat)}</category>
    <pubDate>${it.pubDate}</pubDate>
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
