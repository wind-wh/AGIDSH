/** 精选池读路径（只读）：TS seed（curation.ts）+ 按 slug 批量读库。
 *  性能约定：一次请求最多 2 条 SQL（plugins+L0 一条 LEFT JOIN；评测徽章走 getLatestForRefs），
 *  进程内 60s 缓存；绝不 fetchAllPlugins。缺表/坏数据/DB 异常一律降级为「无卡片」，不 500。
 *  分类体系 v1.3：卡片带主分类（l1Code / l2）与专区归属（zones）；专区 = 跨类目策展，不参与计数去重。 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import {
	CURATED,
	CURATION,
	CURATION_META,
	SCENE_PACKS,
	WEEKLY_BATCHES,
	zonesOfCurationItem,
	type CurationFlags,
} from "../data/curation";
import { SCENES, SCENE_BY_SLUG, type SceneSlug } from "../data/scenes";
import {
	primaryL1Code,
	primaryL2Slug,
	l1CodesOf,
	TAXONOMY_FALLBACK,
	type L1Code,
	type LegacySceneSlug,
} from "../data/taxonomy";
import { getLatestForRefs } from "../lib/eval/repo";

export interface L0Reason {
	label: string;
	hits: number;
}

export interface CuratedCard {
	slug: string;
	title: string;
	titleEn: string;
	owner: string;
	repo: string;
	repoShort: string;
	description: string;
	descriptionEn: string;
	oneLinerZh: string;
	oneLinerEn: string;
	maxCostZh: string;
	/** 主专区（zones 首项）；仅回一级类目池的条目为 null */
	scene: SceneSlug | null;
	/** 所属全部专区（可重叠；OPC 与旧专区可并存） */
	zones: SceneSlug[];
	/** OPC·一人公司 五段工作流编号（1..5） */
	opcSegment?: 1 | 2 | 3 | 4 | 5;
	/** 主分类（由库内 categories 按 primaryRank 派生） */
	l1Code: L1Code | "other";
	l2: string;
	/** 命中的所有一级类目（去重、动线序） */
	l1Hits: L1Code[];
	weight: number;
	flags: CurationFlags;
	l1: { total: number; stars: number; code: string } | null;
	l0: "pass" | "warn" | "unknown";
	l0Reasons: L0Reason[];
	/** 证据三态：实测 x.x / L0 有警告 / 仅提名 · 未测 */
	evidence: "l1" | "warn" | "nominated";
	stars: number;
	license: string;
	kind: string;
	lastPush: string;
	categories: string[];
	preview: string;
	previewObj: Record<string, unknown> | null;
	hasPreview: boolean;
	curatedAt: string;
	curatedBy: string;
	recheckDue: string;
}

const TTL_MS = 60_000;
let memo: { at: number; cards: CuratedCard[] } | null = null;

function dbPath() {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function parseJson<T>(s: unknown, fallback: T): T {
	if (s == null || s === "") return fallback;
	if (typeof s === "object") return s as T;
	try {
		return JSON.parse(String(s)) as T;
	} catch {
		return fallback;
	}
}

function addDays(date: string, days: number): string {
	const t = new Date(`${date}T00:00:00Z`);
	if (isNaN(t.getTime())) return date;
	t.setUTCDate(t.getUTCDate() + days);
	return t.toISOString().slice(0, 10);
}

function previewMeta(raw: unknown): Record<string, unknown> | null {
	const obj = parseJson<any>(raw, null);
	const key = obj?.meta?.storageKey || obj?.storageKey || "";
	return key && typeof key === "string" ? (obj as Record<string, unknown>) : null;
}

function previewUrlOf(obj: Record<string, unknown> | null): string {
	const key = (obj as any)?.meta?.storageKey || (obj as any)?.storageKey || "";
	return key ? `/_emdash/api/media/file/${encodeURIComponent(String(key))}` : "";
}

function repoShortOf(repo: string, slug: string): string {
	if (repo && repo.includes("/")) return repo.split("/").pop() || slug;
	if (repo) return repo;
	const parts = slug.split("-");
	return parts[parts.length - 1] || slug;
}

interface DbRow {
	slug: string;
	locale: string;
	title: string;
	description: string;
	repo: string;
	owner: string;
	stars: number;
	license: string;
	plugin_kind: string;
	last_push: string;
	categories: string;
	preview: string;
	l0_verdict: string | null;
	l0_reasons: string | null;
}

function buildCards(): CuratedCard[] {
	const items = CURATED.filter((c) => c.status === "curated");
	if (!items.length) return [];
	const slugs = items.map((i) => i.slug);
	let rows: DbRow[] = [];
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const ph = slugs.map(() => "?").join(",");
		rows = db
			.prepare(
				`SELECT p.slug, p.locale, p.title, p.description, p.repo, p.owner, p.stars, p.license,
				        p.plugin_kind, p.last_push, p.categories, p.preview,
				        l.final_verdict AS l0_verdict, l.reasons_json AS l0_reasons
				 FROM ec_plugins p
				 LEFT JOIN ec_l0_results l ON l.plugin_ref = p.slug
				 WHERE p.slug IN (${ph}) AND p.locale IN ('zh-CN','en')
				   AND p.status = 'published' AND p.deleted_at IS NULL`,
			)
			.all(...slugs) as unknown as DbRow[];
	} catch {
		rows = [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
	if (!rows.length) return [];

	const bySlug: Record<string, { zh?: DbRow; en?: DbRow }> = {};
	for (const r of rows) {
		bySlug[r.slug] = bySlug[r.slug] || {};
		if (r.locale === "zh-CN") bySlug[r.slug].zh = r;
		else bySlug[r.slug].en = r;
	}

	let badges = new Map<string, { total: number; stars: number; evalCode?: string; version?: string }>();
	try {
		badges = getLatestForRefs(slugs) as any;
	} catch {
		badges = new Map();
	}

	const cards: CuratedCard[] = [];
	for (const it of items) {
		const pair = bySlug[it.slug];
		const zhRow = pair?.zh || pair?.en;
		if (!zhRow) continue; // 查不到就不显示，不留死链
		const enRow = pair?.en || zhRow;
		const b = badges.get(it.slug);
		const l0v = zhRow.l0_verdict === "pass" || zhRow.l0_verdict === "warn" ? zhRow.l0_verdict : "unknown";
		const reasonsRaw = parseJson<any[]>(zhRow.l0_reasons, []);
		const l0Reasons: L0Reason[] = Array.isArray(reasonsRaw)
			? reasonsRaw.slice(0, 3).map((r: any) => ({ label: String(r?.label || r?.code || "注意项"), hits: Number(r?.hits || 1) }))
			: [];
		const l1 = b && b.total != null && b.stars != null
			? { total: Number(b.total), stars: Number(b.stars), code: String(b.evalCode || "") }
			: null;
		const evidence: CuratedCard["evidence"] = l1 ? "l1" : l0v === "warn" ? "warn" : "nominated";
		const descZh = zhRow.description || "";
		const descEn = enRow.description || "";
		const categories = parseJson<string[]>(zhRow.categories, []);
		const zones = zonesOfCurationItem(it);
		const l1Code = primaryL1Code(categories);
		cards.push({
			slug: it.slug,
			title: zhRow.title || it.slug,
			titleEn: enRow.title || zhRow.title || it.slug,
			owner: zhRow.owner || "",
			repo: zhRow.repo || "",
			repoShort: repoShortOf(zhRow.repo || "", it.slug),
			description: descZh,
			descriptionEn: descEn,
			oneLinerZh: it.oneLinerZh || "",
			oneLinerEn: it.oneLinerEn || firstSentence(descEn, 90),
			maxCostZh: it.maxCostZh || "",
			scene: zones[0] ?? null,
			zones,
			opcSegment: it.opcSegment,
			l1Code,
			l2: primaryL2Slug(categories) || TAXONOMY_FALLBACK.slug,
			l1Hits: l1CodesOf(categories),
			weight: Number(it.weight || 99),
			flags: it.flags || {},
			l1,
			l0: l0v,
			l0Reasons,
			evidence,
			stars: Number(zhRow.stars || 0),
			license: zhRow.license || "",
			kind: zhRow.plugin_kind || "plugin",
			lastPush: (zhRow.last_push || "").slice(0, 10),
			categories,
			preview: previewUrlOf(previewMeta(zhRow.preview)),
			previewObj: previewMeta(zhRow.preview),
			hasPreview: !!previewMeta(zhRow.preview),
			curatedAt: it.curatedAt || CURATION_META.reviewedAt,
			curatedBy: it.curatedBy || CURATION_META.reviewedBy,
			recheckDue: addDays(it.curatedAt || CURATION_META.reviewedAt, CURATION_META.recheckDays),
		});
	}
	const sceneOrder = Object.fromEntries(SCENES.map((s) => [s.slug, s.order]));
	cards.sort((a, b) => (sceneOrder[a.scene ?? ""] ?? 99) - (sceneOrder[b.scene ?? ""] ?? 99) || a.weight - b.weight);
	return cards;
}

function firstSentence(s: string, max: number): string {
	const t = String(s || "").replace(/\s+/g, " ").trim();
	if (!t) return "";
	const cut = t.split(/(?<=[.!?。！？])\s/)[0] || t;
	return cut.length > max ? cut.slice(0, max - 1).trimEnd() + "…" : cut;
}

export function getCuratedCards(): CuratedCard[] {
	const now = Date.now();
	if (memo && now - memo.at < TTL_MS) return memo.cards;
	const cards = buildCards();
	memo = { at: now, cards };
	return cards;
}

export function getCuratedBySlug(slug: string | undefined | null): CuratedCard | null {
	if (!slug) return null;
	return getCuratedCards().find((c) => c.slug === slug) || null;
}

export function isCurated(slug: string | undefined | null): boolean {
	return !!getCuratedBySlug(slug);
}

/** 专区成员（zones 含该专区；可重叠） */
export function getSceneCards(scene: SceneSlug): CuratedCard[] {
	return getCuratedCards().filter((c) => c.zones.includes(scene));
}

/** 专区策展计数（不参与导航计数去重） */
export function getSceneCounts(): Record<string, number> {
	const out: Record<string, number> = {};
	for (const s of SCENES) out[s.slug] = 0;
	for (const c of getCuratedCards()) for (const z of c.zones) out[z] = (out[z] || 0) + 1;
	return out;
}

/** 一级类目精选池：任一所含标签命中该 L1（§2「精选命中」口径） */
export function getClassCards(code: L1Code | "other"): CuratedCard[] {
	if (code === "other") return [];
	return getCuratedCards().filter((c) => c.l1Hits.includes(code));
}

export function getNewStars(): CuratedCard[] {
	return getCuratedCards().filter((c) => c.flags.newStar);
}

export function getRecentUpdated(n = 12): CuratedCard[] {
	return [...getCuratedCards()]
		.sort((a, b) => String(b.lastPush).localeCompare(String(a.lastPush)) || b.stars - a.stars)
		.slice(0, n);
}

export interface ScenePackView {
	key: string;
	scene: LegacySceneSlug;
	zh: string;
	en: string;
	descZh: string;
	descEn: string;
	cards: CuratedCard[];
	/** 还有几件候补待复核 */
	pending: number;
}

export function getScenePacks(): ScenePackView[] {
	const cards = getCuratedCards();
	const candidates = CURATION.filter((c) => c.status === "candidate" && c.flags?.scenePack);
	return SCENE_PACKS.map((p) => {
		const members = cards.filter((c) => c.flags.scenePack === p.key);
		const pending = candidates.filter((c) => c.flags?.scenePack === p.key).length;
		return { ...p, cards: members, pending };
	}).filter((p) => p.cards.length > 0);
}

export interface WeeklyBatchView {
	id: string;
	date: string;
	cards: CuratedCard[];
	nextId: string;
}

export function getWeeklyBatch(id?: string | null): WeeklyBatchView {
	const cards = getCuratedCards();
	const idx = Math.max(0, WEEKLY_BATCHES.findIndex((b) => b.id === id));
	const bi = idx >= 0 ? idx : 0;
	const batch = WEEKLY_BATCHES[bi] || { id: "01", date: "", slugs: [] };
	const next = WEEKLY_BATCHES[(bi + 1) % WEEKLY_BATCHES.length];
	const picked = batch.slugs.map((s) => cards.find((c) => c.slug === s)).filter(Boolean) as CuratedCard[];
	return { id: batch.id, date: batch.date, cards: picked, nextId: next?.id || batch.id };
}

/** 兜底页替代：按 taxonomy 主分类 → 该一级类目精选池 top3；other 不给 */
export function getFallbackAlternatives(categories: string[]): { cards: CuratedCard[]; inferred: boolean } {
	const code = primaryL1Code(categories);
	if (code === "other") return { cards: [], inferred: false };
	const list = getClassCards(code).slice(0, 3);
	if (list.length) return { cards: list, inferred: true };
	return { cards: [], inferred: false };
}

export function getEvalScene(code: string): { slug: string; nameZh: string; nameEn: string; color: string } | null {
	const card = getCuratedCards().find((c) => c.l1 && c.l1.code === code);
	if (!card || !card.scene) return null;
	const s = SCENE_BY_SLUG[card.scene];
	return s ? { slug: s.slug, nameZh: s.nameZh, nameEn: s.nameEn, color: s.color } : null;
}

export interface LibraryRow {
	slug: string;
	title: string;
	owner: string;
	repo: string;
	kind: string;
	l0: string;
}

function escapeLike(s: string): string {
	return s.replace(/[\\%_]/g, (m) => `\\${m}`);
}

/** 全库检索（未精选兜底）：只返回基础信息，不返回任何结论；一条 SQL 带窗口计数 */
export function searchLibrary(
	opts: { q?: string; category?: string; exclude?: string[]; limit?: number } = {},
): { total: number; rows: LibraryRow[] } {
	const limit = Math.max(1, Math.min(8, opts.limit ?? 8));
	const q = (opts.q || "").trim();
	const category = (opts.category || "").trim();
	const exclude = (opts.exclude || []).filter(Boolean);
	const where: string[] = ["p.locale = 'zh-CN'", "p.status = 'published'", "p.deleted_at IS NULL"];
	const args: (string | number)[] = [];
	if (q) {
		const like = `%${escapeLike(q)}%`;
		where.push("(p.title LIKE ? ESCAPE '\\' OR p.slug LIKE ? ESCAPE '\\' OR p.repo LIKE ? ESCAPE '\\' OR p.owner LIKE ? ESCAPE '\\')");
		args.push(like, like, like, like);
	}
	if (category) {
		where.push("p.categories LIKE ? ESCAPE '\\'");
		args.push(`%"${escapeLike(category)}"%`);
	}
	if (exclude.length) {
		where.push(`p.slug NOT IN (${exclude.map(() => "?").join(",")})`);
		args.push(...exclude);
	}
	let rows: any[] = [];
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		rows = db
			.prepare(
				`SELECT p.slug, p.title, p.owner, p.repo, p.plugin_kind,
				        (SELECT l.final_verdict FROM ec_l0_results l WHERE l.plugin_ref = p.slug LIMIT 1) AS l0,
				        COUNT(*) OVER() AS total
				 FROM ec_plugins p
				 WHERE ${where.join(" AND ")}
				 ORDER BY p.stars DESC
				 LIMIT ${limit}`,
			)
			.all(...args) as any[];
	} catch {
		rows = [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
	if (!rows.length) return { total: 0, rows: [] };
	const total = Number(rows[0].total || rows.length);
	return {
		total,
		rows: rows.map((r) => ({
			slug: r.slug,
			title: r.title || r.slug,
			owner: r.owner || "",
			repo: r.repo || "",
			kind: r.plugin_kind || "plugin",
			l0: r.l0 || "unchecked",
		})),
	};
}

/** 卡片检索：名称 / slug / 作者 / 仓库 子串匹配（编辑层内存过滤） */
export function searchCurated(q: string): CuratedCard[] {
	const needle = (q || "").trim().toLowerCase();
	if (!needle) return [];
	return getCuratedCards().filter((c) =>
		[c.title, c.titleEn, c.slug, c.owner, c.repo, c.oneLinerZh, c.oneLinerEn].some((v) => String(v || "").toLowerCase().includes(needle)),
	);
}

/** 专区页「相关评测」：本专区池内带 L1 报告的卡片 */
export function getSceneEvals(scene: SceneSlug): CuratedCard[] {
	return getSceneCards(scene).filter((c) => c.l1 && c.l1.code);
}