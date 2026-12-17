/**
 * 小深蓝 · 检索后端（旧站 stats/server.js 的 /api/search 移植 + 向量混合检索升级）
 *
 * 链路：
 *   1) BM25 检索层（retrieval.js，语料来自新站 SQLite 的 ec_plugins 中文条目）
 *   2) 向量检索层（离线 bge-m3 向量 data/xsl-embeddings.bin，查询时 SiliconFlow 现算问题向量）
 *   3) RRF 融合两路召回 → 硅基流动 BAAI/bge-reranker-v2-m3 精排 → 12 条
 *   4) 任一外部依赖失败自动降级（向量失败退化为纯 BM25；精排失败按融合顺序展示）
 *   5) 5 分钟查询缓存 + 三层防刷
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
// @ts-ignore 旧站预处理 JS，已改为 ESM 导出
import { BM25Index } from "./retrieval.js";
import CAT_LABELS from "../../data/xsl-cat-labels.json";

const RECALL_TOPN = 20;
const RERANK_TOPN = 24;
const FINAL_TOPN = 12;
const RRF_K = 60;
const INTRO_CHARS = 400;
const CACHE_TTL_MS = 5 * 60 * 1000;
const RERANK_TIMEOUT_MS = parseInt(process.env.RERANK_TIMEOUT_MS || "6000", 10);
const RERANK_BASE = process.env.RERANK_BASE || "https://api.siliconflow.cn/v1";
const RERANK_MODEL = process.env.RERANK_MODEL || "BAAI/bge-reranker-v2-m3";
const EMBED_BASE = process.env.EMBED_BASE || RERANK_BASE;
const EMBED_MODEL = process.env.EMBED_MODEL || "BAAI/bge-m3";
const EMBED_TIMEOUT_MS = parseInt(process.env.EMBED_TIMEOUT_MS || "5000", 10);
const EMBED_CACHE_MAX = 500;

const LABELS = CAT_LABELS as { kind: Record<string, { zh: string; en: string }>; cat: Record<string, { zh: string; en: string }> };
const catLabelOf = (c: string) => (LABELS.cat && LABELS.cat[c] && LABELS.cat[c].zh) || c;
const kindLabelOf = (k: string) => (LABELS.kind && LABELS.kind[k] && LABELS.kind[k].zh) || k;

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

type VectorIndex = {
	model: string;
	dim: number;
	count: number;
	data: Float32Array;
	bySlug: Map<string, number>;
};

type RateEntry = { burst: number[]; minute: number[]; day: number[] };

type XslState = {
	retriever: { index: any; docs: Candidate[] } | null;
	retrieverPromise: Promise<{ index: any; docs: Candidate[] }> | null;
	vectors: VectorIndex | null;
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
		retriever: null,
		retrieverPromise: null,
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

function contentToPlain(raw: any): string {
	if (!raw) return "";
	try {
		const blocks = typeof raw === "string" ? JSON.parse(raw) : raw;
		if (!Array.isArray(blocks)) return "";
		const parts: string[] = [];
		for (const b of blocks) {
			if (!b || !Array.isArray(b.children)) continue;
			const t = b.children.map((c: any) => (c && typeof c.text === "string" ? c.text : "")).join("");
			if (t.trim()) parts.push(t.trim());
		}
		return parts.join(" ").replace(/\s+/g, " ").trim();
	} catch {
		return "";
	}
}

function buildRetriever(): { index: any; docs: Candidate[] } {
	const t0 = Date.now();
	const db = new DatabaseSync(findDbPath());
	let rows: any[] = [];
	try {
		rows = db
			.prepare(
				"SELECT slug, repo, title, description, content, stars, categories, plugin_kind FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL",
			)
			.all() as any[];
	} finally {
		try {
			db.close();
		} catch {}
	}
	const docs: Candidate[] = rows.map((r) => {
		let cats: string[] = [];
		try {
			const parsed = JSON.parse(r.categories || "[]");
			if (Array.isArray(parsed)) cats = parsed.map(String);
		} catch {}
		const catText = cats
			.map((cc) => `${cc} ${(LABELS.cat[cc] || {}).zh || ""} ${(LABELS.cat[cc] || {}).en || ""}`.toLowerCase())
			.join(" ");
		const full = contentToPlain(r.content);
		return {
			slug: String(r.slug || ""),
			repo: String(r.repo || ""),
			name: String(r.title || ""),
			kind: String(r.plugin_kind || "plugin"),
			stars: Number(r.stars) || 0,
			description: String(r.description || ""),
			categories: cats,
			catText,
			intro: full.slice(0, 400),
			pluginClass: r.plugin_kind === "plugin" || r.plugin_kind === "skin" ? "native" : "other",
		};
	});
	const index = new BM25Index(docs);
	state.buildMs = Date.now() - t0;
	try {
		const s = index.stats();
		console.log(`[xsl-search] BM25 built docs=${s.docs} terms=${s.terms} postings=${s.postings} build=${s.buildMs}ms`);
	} catch {}
	return { index, docs };
}

function getRetriever(): Promise<{ index: any; docs: Candidate[] }> {
	if (state.retriever) return Promise.resolve(state.retriever);
	if (!state.retrieverPromise) {
		state.retrieverPromise = Promise.resolve()
			.then(() => buildRetriever())
			.then((r) => {
				state.retriever = r;
				return r;
			})
			.catch((e) => {
				state.retrieverPromise = null;
				throw e;
			});
	}
	return state.retrieverPromise;
}

/* ---------------- 向量索引（离线矩阵 + 查询时现算） ---------------- */
function loadVectors(): VectorIndex | null {
	if (state.vectors) return state.vectors;
	if (state.vectorsTried) return null;
	state.vectorsTried = true;
	const dir = process.env.XSL_EMBED_DIR || path.join(process.cwd(), "data");
	const metaPath = path.join(dir, "xsl-embeddings.json");
	const binPath = path.join(dir, "xsl-embeddings.bin");
	try {
		if (!fs.existsSync(metaPath) || !fs.existsSync(binPath)) {
			console.warn("[xsl-search] 向量索引不存在，退化 BM25");
			return null;
		}
		const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
		const dim = Number(meta.dim) || 0;
		const slugs: string[] = Array.isArray(meta.slugs) ? meta.slugs : [];
		const count = slugs.length;
		const buf = fs.readFileSync(binPath);
		if (!dim || !count || buf.length !== count * dim * 4) {
			console.warn(`[xsl-search] 向量索引尺寸不符 count=${count} dim=${dim} bytes=${buf.length}`);
			return null;
		}
		const data = new Float32Array(buf.buffer, buf.byteOffset, count * dim);
		const bySlug = new Map<string, number>();
		slugs.forEach((s, i) => bySlug.set(s, i));
		const vi: VectorIndex = { model: String(meta.model || EMBED_MODEL), dim, count, data, bySlug };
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

async function vectorRecall(query: string, docs: Candidate[], apiKey: string): Promise<{ hits: { idx: number; score: number }[]; used: boolean; error?: string }> {
	const vi = loadVectors();
	if (!vi) return { hits: [], used: false, error: "no-index" };
	if (!apiKey) return { hits: [], used: false, error: "no-key" };
	const er = await embedQuery(query, apiKey);
	if (!er.vec) return { hits: [], used: false, error: er.error || "embed-failed" };
	const q = er.vec;
	if (q.length !== vi.dim) return { hits: [], used: false, error: `dim mismatch ${q.length} vs ${vi.dim}` };
	const { data, dim, bySlug } = vi;
	const scored: { idx: number; score: number }[] = [];
	for (let i = 0; i < docs.length; i++) {
		const row = bySlug.get(docs[i].slug);
		if (row === undefined) continue;
		const off = row * dim;
		let dot = 0;
		for (let d = 0; d < dim; d++) dot += data[off + d] * q[d];
		scored.push({ idx: i, score: dot });
	}
	scored.sort((a, b) => b.score - a.score);
	return { hits: scored.slice(0, RECALL_TOPN), used: true };
}

function clipIntro(text: string, max: number): string {
	const s = String(text || "").trim();
	if (s.length <= max) return s;
	const cut = s.slice(0, max);
	const m = cut.match(/[\s\S]*[。！？!?；;]/);
	if (m && m[0].length >= max * 0.5) return m[0].trim();
	return cut.trim();
}

export function candidateDoc(p: Candidate, i: number): string {
	const catsZh = (p.categories || []).map(catLabelOf).join("/");
	const base = `${i + 1}. ${p.repo} (⭐${p.stars}, ${kindLabelOf(p.kind)}, [${catsZh}]): ${(p.description || "").slice(0, 80)}`;
	return p.intro ? `${base}\n   介绍: ${clipIntro(p.intro, INTRO_CHARS)}` : base;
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

async function rerankCandidates(query: string, candidates: Candidate[], apiKey: string, topN: number = FINAL_TOPN) {
	if (!candidates.length) return { list: [] as Candidate[], degraded: false, error: "" };
	const documents = candidates.map((p, i) => candidateDoc(p, i));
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
		const out: Candidate[] = [];
		const seen = new Set<string>();
		for (const r of results) {
			const idx = Number(r.index);
			const p = candidates[idx];
			if (!p || seen.has(p.slug)) continue;
			seen.add(p.slug);
			const sc = Number(r.relevance_score);
			out.push({ ...p, ai_score: Number.isFinite(sc) ? sc : null, ai_reason: "" });
			if (out.length >= topN) break;
		}
		if (!out.length) throw new Error("结果里没有可识别的候选");
		return { list: out, degraded: false, error: "" };
	} catch (e: any) {
		const msg = String((e && e.message) || e);
		console.warn("[xsl-search] rerank 失败:", msg);
		return { list: candidates.slice(0, topN), degraded: true, error: msg };
	} finally {
		clearTimeout(timer);
	}
}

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

/** 混合召回 + 精排，供 /api/search 与对话接口共用。 */
export async function retrievePlugins(
	query: string,
	opts: { finalTopN?: number; useVector?: boolean; useRerank?: boolean } = {},
): Promise<RetrieveOutcome> {
	const t0 = Date.now();
	const finalTopN = Math.max(1, Math.min(20, opts.finalTopN || FINAL_TOPN));
	const apiKey = loadCredential("SILICONFLOW_API_KEY");
	const { index, docs } = await getRetriever();
	const bm = index.search(query, RECALL_TOPN) as { idx: number; score: number }[];

	let vectorHits: { idx: number; score: number }[] = [];
	let vectorOk = false;
	let vectorErr = "";
	if (opts.useVector !== false) {
		const vr = await vectorRecall(query, docs, apiKey);
		vectorHits = vr.hits;
		vectorOk = vr.used;
		if (!vr.used) vectorErr = vr.error || "unavailable";
	}

	// RRF 融合：BM25 召回 + 向量召回各自排名折损相加
	const fused = new Map<number, number>();
	const addList = (hits: { idx: number }[]) => {
		hits.forEach((h, rank) => {
			if (h.idx < 0 || h.idx >= docs.length) return;
			fused.set(h.idx, (fused.get(h.idx) || 0) + 1 / (RRF_K + rank + 1));
		});
	};
	addList(bm);
	if (vectorOk) addList(vectorHits);
	let candidates = [...fused.entries()]
		.sort((a, b) => b[1] - a[1])
		.slice(0, RERANK_TOPN)
		.map(([idx]) => docs[idx])
		.filter(Boolean);
	if (!candidates.length && bm.length) candidates = bm.map((h) => docs[h.idx]).filter(Boolean).slice(0, RERANK_TOPN);

	let list: Candidate[] = candidates.slice(0, finalTopN);
	let degraded = false;
	let rerankErr = "";
	if (candidates.length && opts.useRerank !== false) {
		if (!apiKey) {
			degraded = true;
			rerankErr = "重排序未配置";
		} else {
			const rr = await rerankCandidates(query, candidates, apiKey, finalTopN);
			list = rr.list;
			degraded = rr.degraded;
			rerankErr = rr.error;
		}
	} else if (candidates.length && opts.useRerank === false) {
		degraded = true;
	}

	return {
		list,
		degraded,
		meta: {
			bm25: bm.length,
			vector: vectorHits.length,
			vector_ok: vectorOk,
			vector_error: vectorErr || undefined,
			candidates: candidates.length,
			rerank_degraded: degraded,
			rerank_error: rerankErr || undefined,
			model: RERANK_MODEL,
			elapsed_ms: Date.now() - t0,
		},
	};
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

/** 启动预热：进程启动后由 middleware 首次页面请求触发一次，提前把 BM25 索引与向量矩阵读好。 */
export function warmupXsl(): void {
	if (G.__agidshXslWarmed) return;
	G.__agidshXslWarmed = true;
	const t0 = Date.now();
	getRetriever()
		.then(() => {
			loadVectors();
			console.log(`[xsl-search] warmup done in ${Date.now() - t0}ms`);
		})
		.catch((e) => {
			G.__agidshXslWarmed = false;
			console.warn("[xsl-search] warmup failed:", e && e.message ? e.message : e);
		});
}
