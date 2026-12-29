/**
 * 小深蓝 · 检索后端（全能助手 P0：统一多源语料 + BM25 + 向量 + RRF + 精排）
 *
 * 语料：data/xsl-corpus.json.gz（scripts/build-xsl-corpus.mjs 离线生成，11k 篇）
 *   plugin / article / report / trouble / release / category
 * 向量：data/xsl-embeddings.bin + json（scripts/embed-xsl-corpus.mjs 离线生成，BAAI/bge-m3 1024 维）
 *
 * 链路：
 *   1) BM25 检索层（retrieval.js，全量语料）
 *   2) 向量检索层（离线 bge-m3 向量，查询时 SiliconFlow 现算问题向量）
 *   3) RRF 融合 → 硅基流动 BAAI/bge-reranker-v2-m3 精排 → 按源配额输出
 *   4) 任一外部依赖失败自动降级（向量失败退化为纯 BM25；精排失败按融合顺序）
 *   5) 兼容旧 /api/search：retrievePlugins() = retrieveCorpus(sources=["plugin"])
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { DatabaseSync } from "node:sqlite";
// @ts-ignore 旧站预处理 JS，已改为 ESM 导出
import { BM25Index } from "./retrieval.js";

const RECALL_TOPN = 120;
const RERANK_CANDIDATES = 32;
const FINAL_TOPN = 12;
const RRF_K = 60;
const CACHE_TTL_MS = 5 * 60 * 1000;
const RERANK_TIMEOUT_MS = parseInt(process.env.RERANK_TIMEOUT_MS || "6000", 10);
const RERANK_BASE = process.env.RERANK_BASE || "https://api.siliconflow.cn/v1";
const RERANK_MODEL = process.env.RERANK_MODEL || "BAAI/bge-reranker-v2-m3";
const EMBED_BASE = process.env.EMBED_BASE || RERANK_BASE;
const EMBED_MODEL = process.env.EMBED_MODEL || "BAAI/bge-m3";
const EMBED_TIMEOUT_MS = parseInt(process.env.EMBED_TIMEOUT_MS || "5000", 10);
const EMBED_CACHE_MAX = 2000;

export type CorpusSource = "plugin" | "article" | "report" | "trouble" | "release" | "category" | "guide";

export type CorpusDoc = {
	id: string;
	source: CorpusSource;
	slug: string;
	title: string;
	text: string;
	url: string;
	meta: any;
};

export type CorpusHit = CorpusDoc & { ai_score?: number | null; ai_reason?: string };

export type Candidate = {
	slug: string;
	repo: string;
	name: string;
	kind: string;
	stars: number;
	description: string;
	categories: string[];
	catText: string;
	intro: string;
	pluginClass: string;
	ai_score?: number | null;
	ai_reason?: string;
};

type VectorStore = {
	model: string;
	dim: number;
	count: number;
	data: Float32Array;
	byId: Map<string, number>;
};

type RateEntry = { burst: number[]; minute: number[]; day: number[] };

type XslState = {
	corpus: CorpusDoc[] | null;
	bm25: any | null;
	corpusPromise: Promise<CorpusDoc[]> | null;
	vectors: VectorStore | null;
	vectorsTried: boolean;
	embedCache: Map<string, { ts: number; vec: Float32Array }>;
	cache: Map<string, { ts: number; data: any }>;
	rate: Map<string, RateEntry>;
	globalHits: number[];
	buildMs: number;
};

const G = globalThis as any;
const state: XslState =
	G.__agidshXslState ||
	(G.__agidshXslState = {
		corpus: null,
		bm25: null,
		corpusPromise: null,
		vectors: null,
		vectorsTried: false,
		embedCache: new Map(),
		cache: new Map(),
		rate: new Map(),
		globalHits: [],
		buildMs: 0,
	});
if (!state.embedCache) state.embedCache = new Map();

export function findDbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

/* ---------------- 版本动态实时读取（dsh_releases，60s 缓存；避免助手引用过期版本） ---------------- */
type LiveReleaseRow = {
	version?: string;
	tag?: string;
	name?: string;
	html_url?: string;
	published_at?: string;
	publishedAt?: string;
	prerelease?: number | boolean;
	intro_zh?: string;
	introZh?: string;
	sections_zh_json?: any;
	sectionsZh?: any;
};

const LR: { at: number; rows: LiveReleaseRow[] } = ((globalThis as any).__agidshLiveReleases ||= { at: 0, rows: [] });

function shanghaiDate(iso: any): string {
	try {
		return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(String(iso || "")));
	} catch {
		return String(iso || "").slice(0, 10);
	}
}

function liveReleaseRows(): LiveReleaseRow[] {
	if (LR.rows.length && Date.now() - LR.at < 60_000) return LR.rows;
	let db: any = null;
	try {
		db = new DatabaseSync(findDbPath(), { readOnly: true });
		let rows: LiveReleaseRow[] = [];
		try {
			rows = db
				.prepare(
					"SELECT version, tag, name, html_url, published_at, prerelease, intro_zh, sections_zh_json FROM dsh_releases ORDER BY published_at DESC, tag DESC LIMIT 50",
				)
				.all() as LiveReleaseRow[];
		} catch {
			rows = [];
		}
		if (!rows.length) {
			try {
				const fb = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src", "data", "releases-fallback.json"), "utf8"));
				const list = Array.isArray(fb?.releases) ? fb.releases : [];
				rows = list.map((r: any) => ({
					version: r.version,
					tag: r.tag,
					name: r.name,
					html_url: r.htmlUrl || r.html_url,
					published_at: r.publishedAt || r.published_at,
					prerelease: r.prerelease ? 1 : 0,
					intro_zh: r.introZh || r.intro_zh,
					sections_zh_json: r.sectionsZh || r.sections_zh || [],
				}));
			} catch {}
		}
		LR.rows = rows;
		LR.at = Date.now();
		return rows;
	} catch {
		return LR.rows || [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
}

function liveReleaseSections(raw: any): string {
	try {
		const secs = typeof raw === "string" ? JSON.parse(raw || "[]") : raw;
		if (!Array.isArray(secs)) return "";
		return secs
			.map((s: any) => {
				const items = Array.isArray(s?.items)
					? s.items
							.map((it: any) => (typeof it?.text === "string" ? it.text.trim() : ""))
							.filter(Boolean)
							.join("；")
					: "";
				return items ? `${s.title || s.key || "变更"}：${items}` : "";
			})
			.filter(Boolean)
			.join(" ");
	} catch {
		return "";
	}
}

/**
 * 实时版本记录检索：直接读 dsh_releases（按发布日期倒序），不依赖离线语料。
 * 问「最近/最新更新」→ 返回最新 limit 条；问具体版本号 → 该版本 + 最新 3 条（去重，仍按日期倒序）。
 */
export async function retrieveLiveReleases(query: string, limit = 10, _lang: "zh" | "en" = "zh"): Promise<CorpusHit[]> {
	const rows = liveReleaseRows();
	if (!rows.length) return [];
	const items = rows.map((r): CorpusHit => {
		const v = String(r.version || String(r.tag || "").replace(/^dsh-v?/i, "")).trim();
		const rawPublished = String(r.published_at || r.publishedAt || "");
		const date = shanghaiDate(rawPublished);
		const pre = r.prerelease === true || Number(r.prerelease) === 1;
		const intro = String(r.intro_zh || r.introZh || "").replace(/\s+/g, " ").trim();
		const secs = liveReleaseSections(r.sections_zh_json ?? r.sectionsZh);
		const text = [`版本 ${v}`, `发布日期 ${date}`, pre ? "预发布（prerelease）" : "正式版", intro, secs].filter(Boolean).join(" · ");
		return {
			id: "release:" + v,
			source: "release",
			slug: v,
			title: `DSH ${v} 版本动态`,
			text: text.slice(0, 900),
			url: `/releases/#rel-${v.replace(/[^a-z0-9.-]/gi, "-")}`,
			meta: { version: v, date, publishedAt: rawPublished, prerelease: pre },
		};
	});
	const toks = Array.from(String(query || "").matchAll(/\d+\.\d+(?:\.\d+)?(?:-[a-z0-9.]+)?/gi)).map((m) => m[0].toLowerCase().replace(/^v/, ""));
	if (toks.length) {
		const matched = new Set<number>();
		items.forEach((it, i) => {
			const v = String(it.slug).toLowerCase();
			if (toks.some((t) => v === t || v.startsWith(t + "-") || v.startsWith(t + "."))) matched.add(i);
		});
		if (matched.size) {
			const picked: CorpusHit[] = [];
			for (let i = 0; i < items.length && picked.length < limit; i++) {
				if (matched.has(i) || picked.length < 3) picked.push(items[i]);
			}
			for (const i of matched) {
				if (picked.length >= limit) break;
				if (!picked.includes(items[i])) picked.push(items[i]);
			}
			picked.sort((a, b) => String(b.meta?.publishedAt || "").localeCompare(String(a.meta?.publishedAt || "")));
			return picked.slice(0, limit);
		}
	}
	return items.slice(0, limit);
}

export function loadCredential(name: string): string {
	if (process.env[name]) return String(process.env[name]).trim();
	const home = process.env.HOME || process.env.USERPROFILE || "";
	const files = [
		path.join(process.cwd(), ".secrets", "credentials.yaml"),
		home ? path.join(home, ".dsh", ".credentials.yaml") : "",
	].filter(Boolean);
	const re = new RegExp(name + "\\s*:\\s*['\"]?([^'\"\\s\\r\\n]+)");
	for (const f of files) {
		try {
			const txt = fs.readFileSync(f, "utf8");
			const m = txt.match(re);
			if (m && m[1].trim()) return m[1].trim();
		} catch {}
	}
	return "";
}

/* ---------------- 多源语料加载（离线产物） ---------------- */
function corpusDir(): string {
	return process.env.XSL_DATA_DIR || path.join(process.cwd(), "data");
}

/** 语料构建时间戳：用于答案缓存键，语料一更新旧答案立即失效。 */
let corpusBuiltAt = "";

export function corpusStamp(): string {
	return corpusBuiltAt;
}

function loadCorpusDocs(): CorpusDoc[] {
	const dir = corpusDir();
	const gz = path.join(dir, "xsl-corpus.json.gz");
	const plain = path.join(dir, "xsl-corpus.json");
	let raw = "";
	try {
		if (fs.existsSync(gz)) raw = zlib.gunzipSync(fs.readFileSync(gz)).toString("utf8");
		else if (fs.existsSync(plain)) raw = fs.readFileSync(plain, "utf8");
	} catch (e: any) {
		console.warn("[xsl-search] 语料读取失败:", e && e.message ? e.message : e);
	}
	if (!raw) {
		console.warn("[xsl-search] 语料不存在（data/xsl-corpus.json.gz），检索将为空");
		return [];
	}
	try {
		const j = JSON.parse(raw);
		corpusBuiltAt = String(j.built_at || "");
		const docs = Array.isArray(j.docs) ? j.docs : [];
		return docs.filter((d: any) => d && d.id && d.text);
	} catch (e: any) {
		console.warn("[xsl-search] 语料解析失败:", e && e.message ? e.message : e);
		return [];
	}
}

function toBm25Doc(d: CorpusDoc) {
	const m = d.meta || {};
	return {
		id: d.id,
		name: d.title,
		intro: d.text,
		description: String(m.description || m.excerpt || ""),
		repo: d.id + " " + String(m.repo || d.slug || ""),
		catText: `${d.source} ${d.source === "plugin" ? "插件 工具" : d.source === "article" ? "文章 博客" : d.source === "report" ? "评测 报告 打分" : d.source === "trouble" ? "报错 排错 故障 手册" : d.source === "release" ? "版本 更新 发布" : "类目 分类"}` + " " + String(m.catText || ""),
	};
}

function loadCorpus(): Promise<CorpusDoc[]> {
	if (state.corpus && state.bm25) return Promise.resolve(state.corpus);
	if (!state.corpusPromise) {
		state.corpusPromise = Promise.resolve()
			.then(() => {
				const t0 = Date.now();
				const docs = loadCorpusDocs();
				const bm25Docs = docs.map(toBm25Doc);
				state.bm25 = new BM25Index(bm25Docs);
				state.corpus = docs;
				state.buildMs = Date.now() - t0;
				try {
					const s = state.bm25.stats();
					console.log(`[xsl-search] corpus loaded docs=${docs.length} terms=${s.terms} postings=${s.postings} build=${state.buildMs}ms`);
				} catch {}
				return docs;
			})
			.catch((e) => {
				state.corpusPromise = null;
				throw e;
			});
	}
	return state.corpusPromise;
}

/** 工具层/对话层可同步读取已加载的语料（未 warmup 时返回空数组）。 */
export function getCorpus(): CorpusDoc[] {
	return state.corpus || [];
}

/** 确保语料与 BM25 已加载（工具层使用）。 */
export async function ensureCorpusReady(): Promise<void> {
	await loadCorpus();
}

/* ---------------- 向量索引（离线矩阵 + 查询时现算） ---------------- */
function loadVectors(): VectorStore | null {
	if (state.vectors) return state.vectors;
	if (state.vectorsTried) return null;
	state.vectorsTried = true;
	const dir = corpusDir();
	const metaPath = path.join(dir, "xsl-embeddings.json");
	const binPath = path.join(dir, "xsl-embeddings.bin");
	try {
		if (!fs.existsSync(metaPath) || !fs.existsSync(binPath)) {
			console.warn("[xsl-search] 向量索引不存在，退化 BM25");
			return null;
		}
		const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
		const dim = Number(meta.dim) || 0;
		const ids: string[] = Array.isArray(meta.ids) ? meta.ids : [];
		const slugs: string[] = Array.isArray(meta.slugs) ? meta.slugs : [];
		const count = ids.length || slugs.length;
		const buf = fs.readFileSync(binPath);
		if (!dim || !count || buf.length !== count * dim * 4) {
			console.warn(`[xsl-search] 向量索引尺寸不符 count=${count} dim=${dim} bytes=${buf.length}`);
			return null;
		}
		const data = new Float32Array(buf.buffer, buf.byteOffset, count * dim);
		const byId = new Map<string, number>();
		if (ids.length) ids.forEach((s, i) => byId.set(s, i));
		else slugs.forEach((s, i) => byId.set("plugin:" + s, i));
		const vi: VectorStore = { model: String(meta.model || EMBED_MODEL), dim, count, data, byId };
		state.vectors = vi;
		console.log(`[xsl-search] vectors loaded count=${count} dim=${dim} model=${vi.model} bytes=${buf.length}`);
		return vi;
	} catch (e: any) {
		console.warn("[xsl-search] 向量索引加载失败:", e && e.message ? e.message : e);
		return null;
	}
}

async function embedQuery(query: string, apiKey: string): Promise<{ vec: Float32Array | null; error?: string; cached?: boolean }> {
	const key = String(query || "").trim().toLowerCase();
	if (!key) return { vec: null, error: "empty" };
	const hit = state.embedCache.get(key);
	if (hit && Date.now() - hit.ts < CACHE_TTL_MS) return { vec: hit.vec, cached: true };
	const url = String(EMBED_BASE).replace(/\/+$/, "") + "/embeddings";
	const ctrl = new AbortController();
	const timer = setTimeout(() => ctrl.abort(), EMBED_TIMEOUT_MS);
	try {
		const resp = await fetch(url, {
			method: "POST",
			signal: ctrl.signal,
			headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
			body: JSON.stringify({ model: EMBED_MODEL, input: [query], encoding_format: "float" }),
		});
		const txt = await resp.text();
		if (!resp.ok) throw new Error("HTTP " + resp.status + ": " + txt.slice(0, 160));
		const j = JSON.parse(txt);
		const arr = j.data && j.data[0] && j.data[0].embedding;
		if (!Array.isArray(arr) || !arr.length) throw new Error("空向量");
		let s = 0;
		const vec = new Float32Array(arr.length);
		for (let i = 0; i < arr.length; i++) {
			const v = Number(arr[i]) || 0;
			vec[i] = v;
			s += v * v;
		}
		const inv = s > 0 ? 1 / Math.sqrt(s) : 0;
		for (let i = 0; i < vec.length; i++) vec[i] *= inv;
		if (state.embedCache.size >= EMBED_CACHE_MAX) {
			const first = state.embedCache.keys().next().value;
			if (first !== undefined) state.embedCache.delete(first);
		}
		state.embedCache.set(key, { ts: Date.now(), vec });
		return { vec };
	} catch (e: any) {
		const msg = String((e && e.message) || e);
		return { vec: null, error: msg };
	} finally {
		clearTimeout(timer);
	}
}

async function vectorRecall(
	query: string,
	docs: CorpusDoc[],
	apiKey: string,
	limit: number,
): Promise<{ hits: { idx: number; score: number }[]; used: boolean; error?: string }> {
	const vi = loadVectors();
	if (!vi) return { hits: [], used: false, error: "no-index" };
	if (!apiKey) return { hits: [], used: false, error: "no-key" };
	const er = await embedQuery(query, apiKey);
	if (!er.vec) return { hits: [], used: false, error: er.error || "embed-failed" };
	const q = er.vec;
	if (q.length !== vi.dim) return { hits: [], used: false, error: `dim mismatch ${q.length} vs ${vi.dim}` };
	const { data, dim, byId } = vi;
	const scored: { idx: number; score: number }[] = [];
	for (let i = 0; i < docs.length; i++) {
		const row = byId.get(docs[i].id);
		if (row === undefined) continue;
		const off = row * dim;
		let dot = 0;
		for (let d = 0; d < dim; d++) dot += data[off + d] * q[d];
		scored.push({ idx: i, score: dot });
	}
	scored.sort((a, b) => b.score - a.score);
	return { hits: scored.slice(0, limit), used: true };
}

/* ---------------- 插件兼容视图 ---------------- */
export function candidateDoc(p: Candidate, i: number): string {
	const catsZh = (p.categories || []).join("/");
	const base = `${i + 1}. ${p.repo} (⭐${p.stars}, ${p.kind}, [${catsZh}]): ${(p.description || "").slice(0, 80)}`;
	return p.intro ? `${base}\n   介绍: ${p.intro.slice(0, 400)}` : base;
}

export function toPluginCard(p: Candidate) {
	return {
		slug: p.slug,
		repo: p.repo,
		stars: p.stars || 0,
		kind: p.kind,
		cat: (p.categories && p.categories[0]) || "other",
		cats: p.categories || [],
		d: (p.description || "").slice(0, 160),
		n: p.pluginClass === "native" ? 1 : 0,
		ai_score: p.ai_score == null ? null : p.ai_score,
		ai_reason: p.ai_reason || "",
	};
}

function candidateFromCorpusDoc(d: CorpusDoc): Candidate {
	const m = d.meta || {};
	return {
		slug: d.slug,
		repo: String(m.repo || ""),
		name: d.title,
		kind: String(m.kind || "plugin"),
		stars: Number(m.stars) || 0,
		description: String(m.description || ""),
		categories: Array.isArray(m.categories) ? m.categories.map(String) : [],
		catText: String(m.catText || ""),
		intro: String(m.intro || ""),
		pluginClass: String(m.pluginClass || "other"),
	};
}

/* ---------------- 精排（通用：任意语料文档） ---------------- */
async function rerankDocs(query: string, docs: CorpusDoc[], apiKey: string, topN: number): Promise<{ list: CorpusHit[]; degraded: boolean; error: string }> {
	if (!docs.length) return { list: [], degraded: false, error: "" };
	const documents = docs.map((d) => `${d.title}: ${String(d.text || "").slice(0, 700)}`);
	const url = String(RERANK_BASE).replace(/\/+$/, "") + "/rerank";
	const ctrl = new AbortController();
	const timer = setTimeout(() => ctrl.abort(), RERANK_TIMEOUT_MS);
	try {
		const resp = await fetch(url, {
			method: "POST",
			signal: ctrl.signal,
			headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
			body: JSON.stringify({ model: RERANK_MODEL, query, documents, top_n: topN, return_documents: false }),
		});
		const text = await resp.text();
		if (!resp.ok) throw new Error("HTTP " + resp.status + ": " + text.slice(0, 160));
		const j = JSON.parse(text);
		const results = Array.isArray(j.results) ? j.results : [];
		if (!results.length) throw new Error("空结果");
		const out: CorpusHit[] = [];
		const seen = new Set<string>();
		for (const r of results) {
			const idx = Number(r.index);
			const d = docs[idx];
			if (!d || seen.has(d.id)) continue;
			seen.add(d.id);
			const sc = Number(r.relevance_score);
			out.push({ ...d, ai_score: Number.isFinite(sc) ? sc : null, ai_reason: "" });
			if (out.length >= topN) break;
		}
		if (!out.length) throw new Error("结果里没有可识别的候选");
		return { list: out, degraded: false, error: "" };
	} catch (e: any) {
		const msg = String((e && e.message) || e);
		console.warn("[xsl-search] rerank 失败:", msg);
		return { list: docs.slice(0, topN).map((d) => ({ ...d, ai_score: null })), degraded: true, error: msg };
	} finally {
		clearTimeout(timer);
	}
}

const DEFAULT_FINAL_CAPS: Record<string, number> = { plugin: 4, article: 2, report: 2, trouble: 2, release: 2, category: 2, guide: 3 };

export type RetrieveCorpusOptions = {
	sources?: CorpusSource[];
	finalTopN?: number;
	useVector?: boolean;
	useRerank?: boolean;
	perSource?: Partial<Record<CorpusSource, number>>;
};

export interface RetrieveCorpusOutcome {
	list: CorpusHit[];
	degraded: boolean;
	meta: {
		bm25: number;
		vector: number;
		vector_ok: boolean;
		vector_error?: string;
		candidates: number;
		rerank_degraded: boolean;
		rerank_error?: string;
		model: string;
		elapsed_ms: number;
	};
}

/** 多源检索：BM25 + 向量 RRF → 精排 → 按源配额。 */
export async function retrieveCorpus(query: string, opts: RetrieveCorpusOptions = {}): Promise<RetrieveCorpusOutcome> {
	const t0 = Date.now();
	const docs = await loadCorpus();
	const q = String(query || "").trim();
	const finalTopN = Math.max(1, Math.min(20, opts.finalTopN || 8));
	const sourceFilter = opts.sources && opts.sources.length ? new Set<CorpusSource>(opts.sources) : null;
	const apiKey = loadCredential("SILICONFLOW_API_KEY");

	let bmHits: { idx: number; score: number }[] = [];
	if (state.bm25 && q) {
		bmHits = state.bm25.search(q, RECALL_TOPN) as { idx: number; score: number }[];
		if (sourceFilter) bmHits = bmHits.filter((h) => docs[h.idx] && sourceFilter.has(docs[h.idx].source));
	}

	let vecHits: { idx: number; score: number }[] = [];
	let vecOk = false;
	let vecErr = "";
	if (opts.useVector !== false && q) {
		const vr = await vectorRecall(q, docs, apiKey, RECALL_TOPN);
		vecOk = vr.used;
		if (!vr.used) vecErr = vr.error || "unavailable";
		vecHits = vr.hits;
		if (sourceFilter) vecHits = vecHits.filter((h) => docs[h.idx] && sourceFilter.has(docs[h.idx].source));
	}

	// RRF 融合
	const fused = new Map<number, number>();
	const addList = (hits: { idx: number }[]) => {
		hits.forEach((h, rank) => {
			if (h.idx < 0 || h.idx >= docs.length) return;
			fused.set(h.idx, (fused.get(h.idx) || 0) + 1 / (RRF_K + rank + 1));
		});
	};
	addList(bmHits);
	if (vecOk) addList(vecHits);

	let rankedIdx = [...fused.entries()].sort((a, b) => b[1] - a[1]).map(([idx]) => idx);
	if (!rankedIdx.length && bmHits.length) rankedIdx = bmHits.map((h) => h.idx);

	// 候选池：按每源预配额（最终配额 × 3）截 RERANK_CANDIDATES
	const caps: Record<string, number> = { ...DEFAULT_FINAL_CAPS, ...(opts.perSource || {}) };
	const singleSource = sourceFilter && sourceFilter.size === 1;
	const preCaps: Record<string, number> = {};
	for (const k of Object.keys(caps)) preCaps[k] = singleSource ? RERANK_CANDIDATES : Math.max(4, caps[k] * 3);
	const preCnt: Record<string, number> = {};
	let candIdx: number[] = [];
	for (const idx of rankedIdx) {
		const d = docs[idx];
		if (!d) continue;
		const cap = preCaps[d.source] ?? 4;
		if ((preCnt[d.source] || 0) >= cap) continue;
		preCnt[d.source] = (preCnt[d.source] || 0) + 1;
		candIdx.push(idx);
		if (candIdx.length >= RERANK_CANDIDATES) break;
	}
	const candidates = candIdx.map((i) => docs[i]).filter(Boolean);

	let list: CorpusHit[] = [];
	let degraded = false;
	let rerankErr = "";
	if (candidates.length && opts.useRerank !== false) {
		if (!apiKey) {
			degraded = true;
			rerankErr = "重排序未配置";
			list = candidates.map((d) => ({ ...d, ai_score: null }));
		} else {
			const rr = await rerankDocs(q, candidates, apiKey, RERANK_CANDIDATES);
			list = rr.list;
			degraded = rr.degraded;
			rerankErr = rr.error;
		}
	} else if (candidates.length && opts.useRerank === false) {
		degraded = true;
		list = candidates.map((d) => ({ ...d, ai_score: null }));
	}

	if (singleSource) {
		list = list.slice(0, finalTopN);
	} else {
		// 保证多样性：按源配额挑选
		const picked: CorpusHit[] = [];
		const cnt: Record<string, number> = {};
		for (const item of list) {
			const cap = caps[item.source] ?? 2;
			if ((cnt[item.source] || 0) >= cap) continue;
			picked.push(item);
			cnt[item.source] = (cnt[item.source] || 0) + 1;
			if (picked.length >= finalTopN) break;
		}
		// 配额限制导致不足时，按原序补足
		if (picked.length < finalTopN) {
			const seen = new Set(picked.map((x) => x.id));
			for (const item of list) {
				if (seen.has(item.id)) continue;
				picked.push(item);
				if (picked.length >= finalTopN) break;
			}
		}
		list = picked;
	}

	return {
		list,
		degraded,
		meta: {
			bm25: bmHits.length,
			vector: vecHits.length,
			vector_ok: vecOk,
			vector_error: vecErr || undefined,
			candidates: candidates.length,
			rerank_degraded: degraded,
			rerank_error: rerankErr || undefined,
			model: RERANK_MODEL,
			elapsed_ms: Date.now() - t0,
		},
	};
}

/* ---------------- 旧接口兼容：插件专用检索 ---------------- */
export interface RetrieveOutcome {
	list: Candidate[];
	degraded: boolean;
	meta: {
		bm25: number;
		vector: number;
		vector_ok: boolean;
		vector_error?: string;
		candidates: number;
		rerank_degraded: boolean;
		rerank_error?: string;
		model: string;
		elapsed_ms: number;
	};
}

/** 旧 /api/search 与对话旧链路用：只查 plugin 源，返回 Candidate 形态。 */
export async function retrievePlugins(
	query: string,
	opts: { finalTopN?: number; useVector?: boolean; useRerank?: boolean } = {},
): Promise<RetrieveOutcome> {
	const out = await retrieveCorpus(query, {
		sources: ["plugin"],
		finalTopN: opts.finalTopN || FINAL_TOPN,
		useVector: opts.useVector,
		useRerank: opts.useRerank,
	});
	const list: Candidate[] = out.list.map((h) => ({ ...candidateFromCorpusDoc(h), ai_score: h.ai_score ?? null, ai_reason: "" }));
	return { list, degraded: out.degraded, meta: out.meta };
}

/* ---------------- 防刷（沿用旧站阈值，进程内计数） ---------------- */
const XSL_RATE_BURST = { windowMs: 10_000, max: 5 };
const XSL_RATE_MINUTE = { windowMs: 60_000, max: 15 };
const XSL_RATE_DAY = { windowMs: 24 * 3600_000, max: 200 };
const XSL_GLOBAL = { windowMs: 60_000, max: 300 };

function prune(arr: number[], windowMs: number, now: number) {
	while (arr.length && now - arr[0] > windowMs) arr.shift();
}

export function checkXslRate(ip: string): { ok: boolean; reason?: string; retryAfter?: number } {
	const now = Date.now();
	prune(state.globalHits, XSL_GLOBAL.windowMs, now);
	if (state.globalHits.length >= XSL_GLOBAL.max) {
		return { ok: false, reason: "global", retryAfter: Math.max(1, Math.ceil((state.globalHits[0] + XSL_GLOBAL.windowMs - now) / 1000)) };
	}
	const key = ip || "unknown";
	let ent = state.rate.get(key);
	if (!ent) {
		ent = { burst: [], minute: [], day: [] };
		state.rate.set(key, ent);
	}
	prune(ent.burst, XSL_RATE_BURST.windowMs, now);
	prune(ent.minute, XSL_RATE_MINUTE.windowMs, now);
	prune(ent.day, XSL_RATE_DAY.windowMs, now);
	const retryOf = (arr: number[], win: number) => Math.max(1, Math.ceil((arr[0] + win - now) / 1000));
	if (ent.burst.length >= XSL_RATE_BURST.max) return { ok: false, reason: "burst", retryAfter: retryOf(ent.burst, XSL_RATE_BURST.windowMs) };
	if (ent.minute.length >= XSL_RATE_MINUTE.max) return { ok: false, reason: "minute", retryAfter: retryOf(ent.minute, XSL_RATE_MINUTE.windowMs) };
	if (ent.day.length >= XSL_RATE_DAY.max) return { ok: false, reason: "daily", retryAfter: retryOf(ent.day, XSL_RATE_DAY.windowMs) };
	ent.burst.push(now);
	ent.minute.push(now);
	ent.day.push(now);
	state.globalHits.push(now);
	if (state.rate.size > 2000) {
		for (const [k, v] of state.rate) if (!v.day.length || now - v.day[v.day.length - 1] > XSL_RATE_DAY.windowMs) state.rate.delete(k);
	}
	return { ok: true };
}

export interface XslResult {
	status: number;
	headers?: Record<string, string>;
	body: any;
}

export async function handleXslSearch(rawQuery: any, ip: string): Promise<XslResult> {
	const query = String(rawQuery || "").trim().slice(0, 200);
	if (!query) return { status: 400, body: { error: "empty q" } };

	const cacheKey = query.toLowerCase();
	const hit = state.cache.get(cacheKey);
	if (hit && Date.now() - hit.ts < CACHE_TTL_MS) {
		return { status: 200, body: { ...hit.data, cached: true } };
	}

	const rl = checkXslRate(ip);
	if (!rl.ok) {
		console.log(`[xsl-search] 429 rate=${rl.reason} ip=${ip || "unknown"}`);
		return {
			status: 429,
			headers: { "Retry-After": String(rl.retryAfter || 1) },
			body: {
				error: "rate limit",
				reason: rl.reason,
				retry_after: rl.retryAfter,
				message:
					rl.reason === "burst"
						? "问得太快了，稍等几秒再试"
						: rl.reason === "daily"
							? "今日提问次数已达上限，请明天再来"
							: "当前访问量过大，请稍后再试",
			},
		};
	}

	const t0 = Date.now();
	const out = await retrievePlugins(query, { finalTopN: FINAL_TOPN });
	if (!out.list.length) {
		return { status: 200, body: { q: query, total: 0, results: [], elapsed_ms: Date.now() - t0, cached: false, degraded: !!out.degraded } };
	}
	if (out.degraded) console.warn("[xsl-search] degraded:", out.meta.rerank_error || "unknown");

	const data = {
		q: query,
		total: out.list.length,
		results: out.list.map(toPluginCard),
		elapsed_ms: Date.now() - t0,
		cached: false,
		degraded: !!out.degraded,
		rank: {
			mode: out.meta.vector_ok ? "hybrid-rerank" : "bm25-rerank",
			model: RERANK_MODEL,
			candidates: out.meta.candidates,
			vector_ok: out.meta.vector_ok,
		},
	};
	if (!out.degraded) {
		if (state.cache.size > 300) {
			const first = state.cache.keys().next().value;
			if (first !== undefined) state.cache.delete(first);
		}
		state.cache.set(cacheKey, { ts: Date.now(), data });
	}
	return { status: 200, body: data };
}

/** 启动预热：提前把语料 BM25 索引与向量矩阵读好（不在请求路径重建）。 */
export function warmupXsl(): void {
	if (G.__agidshXslWarmed) return;
	G.__agidshXslWarmed = true;
	const t0 = Date.now();
	loadCorpus()
		.then(() => {
			loadVectors();
			console.log(`[xsl-search] warmup done in ${Date.now() - t0}ms`);
		})
		.catch((e) => {
			G.__agidshXslWarmed = false;
			console.warn("[xsl-search] warmup failed:", e && e.message ? e.message : e);
		});
}