/**
 * DSH 专题三源聚合层（blog_posts + ai_news + 代码态 PLAYS）。
 * 门户 /blog/、首页第 05 块与文章页共用这一层；V1.55.0 起不再有独立专题 Hub 页面。
 */
import { getEmDashCollection } from "emdash";
import { fetchAllEntries } from "./list-query";
import { COLUMNS, COLUMN_MAP, EVIDENCE_LEVELS, isColumnSlug, type ColumnSlug } from "../data/columns";
import { TOPICS, isKnownTopicSlug } from "../data/topics";
import { PLAYS } from "../data/plays";

export interface FeedItem {
	key: string;
	source: "post" | "news" | "play";
	url: string;
	slug: string;
	title: string;
	excerpt: string;
	column: ColumnSlug;
	columnName: string;
	topicSlugs: string[];
	evidenceLevel: keyof typeof EVIDENCE_LEVELS;
	evidenceLabel: string;
	isUnrunWarning: boolean;
	stamp: number;
	dateLabel: string;
	verifiedAt: string;
	verifiedLabel: string;
	cover: any;
	featuredOrder: number | null;
}

export function parseJsonArray(value: unknown): string[] {
	if (Array.isArray(value)) return value.map((x) => String(x).trim()).filter(Boolean);
	if (typeof value === "string" && value.trim()) {
		const s = value.trim();
		if (s.startsWith("[")) {
			try {
				const parsed = JSON.parse(s);
				if (Array.isArray(parsed)) return parsed.map((x) => String(x).trim()).filter(Boolean);
			} catch {}
		}
		return s.split(",").map((x) => x.trim()).filter(Boolean);
	}
	return [];
}

export function parseSourceItems(value: unknown): { label: string; url: string; date?: string; level?: string }[] {
	let arr: any[] = [];
	if (Array.isArray(value)) arr = value;
	else if (typeof value === "string" && value.trim().startsWith("[")) {
		try {
			const p = JSON.parse(value);
			if (Array.isArray(p)) arr = p;
		} catch {}
	}
	return arr
		.filter((x) => x && typeof x.label === "string" && typeof x.url === "string" && /^https?:\/\//i.test(x.url))
		.slice(0, 10)
		.map((x) => ({
			label: String(x.label),
			url: String(x.url),
			...(x.date ? { date: String(x.date).slice(0, 10) } : {}),
			...(x.level ? { level: String(x.level) } : {}),
		}));
}

export function parseKeyFacts(value: unknown): string[] {
	return String(value ?? "")
		.split(/\r?\n/)
		.map((s) => s.trim())
		.filter(Boolean)
		.slice(0, 5);
}

export function dateOnly(value: unknown): string {
	const raw = String(value ?? "");
	if (!raw) return "";
	const d = new Date(raw);
	if (!Number.isNaN(d.getTime())) {
		return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
	}
	return raw.slice(0, 10);
}

export function dotDate(value: unknown): string {
	const s = dateOnly(value);
	return s ? s.replace(/-/g, ".") : "";
}

function entryToFeedItem(e: any, source: "post" | "news"): FeedItem | null {
	const d = e?.data ?? {};
	const slug = String(e?.slug ?? "");
	const title = String(d.title ?? "").trim();
	if (!slug || !title) return null;
	const dateLabel = dateOnly(d.source_date || e?.publishedAt || e?.published_at);
	const stamp = dateLabel ? new Date(`${dateLabel}T00:00:00Z`).getTime() : 0;
	const col: ColumnSlug = isColumnSlug(d.column) ? d.column : "archive";
	const topics = parseJsonArray(d.topic_slugs).filter((s) => isKnownTopicSlug(s)).slice(0, 2);
	const level = (typeof d.evidence_level === "string" && d.evidence_level in EVIDENCE_LEVELS
		? d.evidence_level
		: "official") as keyof typeof EVIDENCE_LEVELS;
	const fo = Number(d.featured_order);
	return {
		key: `${source}:${slug}`,
		source,
		url: source === "post" ? `/blog/${slug}/` : `/ai-news/${slug}/`,
		slug,
		title,
		excerpt: String(d.excerpt ?? ""),
		column: col,
		columnName: COLUMN_MAP[col]?.name ?? "资料编年",
		topicSlugs: topics,
		evidenceLevel: level,
		evidenceLabel: level === "compiled" ? "汇编整理 · 非实测" : EVIDENCE_LEVELS[level].label,
		isUnrunWarning: EVIDENCE_LEVELS[level].isWarning,
		stamp: Number.isFinite(stamp) ? stamp : 0,
		dateLabel: dotDate(dateLabel),
		verifiedAt: dateOnly(d.verified_at),
		verifiedLabel: dotDate(d.verified_at),
		cover: d.cover ?? null,
		featuredOrder: d.featured_order !== undefined && d.featured_order !== null && d.featured_order !== "" && Number.isFinite(fo) ? fo : null,
	};
}

function playToFeedItem(p: any): FeedItem {
	const col: ColumnSlug = "play";
	const level: keyof typeof EVIDENCE_LEVELS = p.e2eTested ? "tested" : "compiled";
	const dateLabel = dateOnly(p.date);
	const stamp = dateLabel ? new Date(`${dateLabel}T00:00:00Z`).getTime() : 0;
	return {
		key: `play:${p.slug}`,
		source: "play",
		url: `/play/${p.slug}/`,
		slug: String(p.slug),
		title: String(p.title?.zh ?? p.slug),
		excerpt: String(p.subtitle?.zh ?? ""),
		column: col,
		columnName: COLUMN_MAP[col].name,
		topicSlugs: TOPICS.filter((t) => (t.playSlugs ?? []).includes(p.slug)).map((t) => t.slug),
		evidenceLevel: level,
		evidenceLabel: p.e2eTested ? "本站实跑记录" : "路线汇编 · 未实跑",
		isUnrunWarning: !p.e2eTested,
		stamp: Number.isFinite(stamp) ? stamp : 0,
		dateLabel: dotDate(dateLabel),
		verifiedAt: dateLabel,
		verifiedLabel: dotDate(dateLabel),
		cover: null,
		featuredOrder: null,
	};
}

export async function loadFeedItems(setCache?: (hint: unknown) => void): Promise<FeedItem[]> {
	const orderBy = { source_date: "desc" } as Record<string, "asc" | "desc">;
	const extra = { locale: "zh-CN" };
	const [deepRows, flashRows] = await Promise.all([
		fetchAllEntries(getEmDashCollection as any, "blog_posts", orderBy, setCache, extra),
		fetchAllEntries(getEmDashCollection as any, "ai_news", orderBy, setCache, extra),
	]);
	const items: FeedItem[] = [
		...(deepRows as any[]).map((e) => entryToFeedItem(e, "post")).filter((x): x is FeedItem => x !== null),
		...(flashRows as any[]).map((e) => entryToFeedItem(e, "news")).filter((x): x is FeedItem => x !== null),
		...PLAYS.map(playToFeedItem),
	];
	return items.sort((a, b) => {
		// 日期优先：新文章始终排在前；featuredOrder 仅作同日内的策展次序
		if (b.stamp !== a.stamp) return b.stamp - a.stamp;
		const fa = a.featuredOrder ?? Number.MAX_SAFE_INTEGER;
		const fb = b.featuredOrder ?? Number.MAX_SAFE_INTEGER;
		return fa - fb;
	});
}

/** 专题聚合的全部条目：显式策展的 playSlugs + 文章中 topic_slugs 命中的项 */
export function itemsForTopic(topicSlug: string, all: FeedItem[]): FeedItem[] {
	const t = TOPICS.find((x) => x.slug === topicSlug);
	const playSet = new Set(t?.playSlugs ?? []);
	return all.filter((it) => it.topicSlugs.includes(topicSlug) || (it.source === "play" && playSet.has(it.slug)));
}

export function columnCount(items: FeedItem[], col: ColumnSlug): number {
	return items.filter((i) => i.column === col).length;
}

export { COLUMNS, COLUMN_MAP, EVIDENCE_LEVELS };
