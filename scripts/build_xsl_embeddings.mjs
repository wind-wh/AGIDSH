/**
 * 离线构建小深蓝向量索引：把 ec_plugins 里的中文已发布插件描述批量送 SiliconFlow bge-m3，
 * 归一化后写成 data/xsl-embeddings.bin（Float32 小端矩阵）+ data/xsl-embeddings.json（元数据）。
 *
 * 用法：node scripts/build_xsl_embeddings.mjs
 * 环境变量：EMDASH_DB_PATH（默认 ./data.db）、SILICONFLOW_API_KEY（默认读 .secrets/credentials.yaml）
 * 特点：按批缓存到 scripts/.embed-cache/，失败/限流后重跑可断点续传。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";

const MODEL = process.env.EMBED_MODEL || "BAAI/bge-m3";
const BASE = (process.env.EMBED_BASE || "https://api.siliconflow.cn/v1").replace(/\/+$/, "");
const BATCH = parseInt(process.env.EMBED_BATCH || "24", 10);
const CONCURRENCY = parseInt(process.env.EMBED_CONCURRENCY || "2", 10);
const OUT_DIR = process.env.XSL_EMBED_DIR || path.join(process.cwd(), "data");
const CACHE_DIR = path.join(process.cwd(), "scripts", ".embed-cache");

function loadKey() {
	if (process.env.SILICONFLOW_API_KEY) return process.env.SILICONFLOW_API_KEY.trim();
	const f = path.join(process.cwd(), ".secrets", "credentials.yaml");
	const m = fs.readFileSync(f, "utf8").match(/SILICONFLOW_API_KEY\s*:\s*['"]?([^'"\s]+)/);
	return m ? m[1].trim() : "";
}
async function loadLabels() {
	const kind = { plugin: { zh: "插件" }, client: { zh: "客户端" }, bundle: { zh: "套件" }, collection: { zh: "合集" }, skin: { zh: "皮肤" }, resource: { zh: "资源" } };
	try {
		const mod = await import(pathToFileURL(path.join(process.cwd(), "src", "data", "taxonomy.ts")).href);
		const cat = {};
		for (const l of mod.TAXONOMY_L2) cat[l.slug] = { zh: l.zh, en: l.en };
		cat[mod.TAXONOMY_FALLBACK.slug] = { zh: mod.TAXONOMY_FALLBACK.zh, en: mod.TAXONOMY_FALLBACK.en };
		return { kind, cat };
	} catch {
		return { kind, cat: {} };
	}
}
function plain(raw) {
	if (!raw) return "";
	try {
		const blocks = typeof raw === "string" ? JSON.parse(raw) : raw;
		if (!Array.isArray(blocks)) return "";
		const parts = [];
		for (const b of blocks) {
			if (!b || !Array.isArray(b.children)) continue;
			const t = b.children.map((c) => (c && typeof c.text === "string" ? c.text : "")).join("");
			if (t.trim()) parts.push(t.trim());
		}
		return parts.join(" ").replace(/\s+/g, " ").trim();
	} catch {
		return "";
	}
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const key = loadKey();
if (!key) throw new Error("缺少 SILICONFLOW_API_KEY");
const labels = await loadLabels();
const dbPath = process.env.EMDASH_DB_PATH || path.join(process.cwd(), "data.db");
const db = new DatabaseSync(dbPath);
const rows = db
	.prepare(
		"SELECT slug, repo, title, description, content, stars, categories, plugin_kind FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL",
	)
	.all();
db.close();
console.log(`[embed] docs=${rows.length} model=${MODEL} db=${dbPath}`);

const slugOrder = [];
const texts = [];
for (const r of rows) {
	const slug = String(r.slug || "").trim();
	if (!slug) continue;
	let cats = [];
	try {
		const p = JSON.parse(r.categories || "[]");
		if (Array.isArray(p)) cats = p.map(String);
	} catch {}
	const catsZh = cats.map((c) => (labels.cat && labels.cat[c] && labels.cat[c].zh) || c).join("、");
	const kindZh = (labels.kind && labels.kind[r.plugin_kind] && labels.kind[r.plugin_kind].zh) || r.plugin_kind || "插件";
	const intro = plain(r.content).slice(0, 520);
	const text = [
		`插件：${r.title || r.repo || slug}`,
		`仓库：${r.repo || ""}`,
		`类型：${kindZh}${catsZh ? "；分类：" + catsZh : ""}`,
		`星标：${Number(r.stars) || 0}`,
		`简介：${String(r.description || "").slice(0, 200)}`,
		intro ? `介绍：${intro}` : "",
	]
		.filter(Boolean)
		.join("\n");
	slugOrder.push(slug);
	texts.push(text);
}

let rateLimitedUntil = 0;

async function embedBatch(batch) {
	let lastErr;
	for (let attempt = 1; attempt <= 10; attempt++) {
		const wait = rateLimitedUntil - Date.now();
		if (wait > 0) await sleep(Math.min(wait, 30000));
		const ctrl = new AbortController();
		const timer = setTimeout(() => ctrl.abort(), 90_000);
		try {
			const resp = await fetch(`${BASE}/embeddings`, {
				method: "POST",
				signal: ctrl.signal,
				headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
				body: JSON.stringify({ model: MODEL, input: batch, encoding_format: "float" }),
			});
			const txt = await resp.text();
			if (resp.status === 429) {
				const ra = parseInt(resp.headers.get("retry-after") || "0", 10);
				const pause = (ra > 0 ? ra * 1000 : Math.min(60000, 15000 * attempt)) + 1500;
				rateLimitedUntil = Math.max(rateLimitedUntil, Date.now() + pause);
				console.log(`[embed] 429 TPM，暂停 ${Math.round(pause / 1000)}s 后重试（第 ${attempt} 次）`);
				continue;
			}
			if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${txt.slice(0, 240)}`);
			const j = JSON.parse(txt);
			const arr = j.data;
			if (!Array.isArray(arr) || arr.length !== batch.length) throw new Error("返回条数不匹配");
			const out = new Array(batch.length);
			for (const it of arr) out[Number(it.index)] = it.embedding;
			return out;
		} catch (e) {
			lastErr = e;
			await sleep(1200 * attempt);
		} finally {
			clearTimeout(timer);
		}
	}
	throw lastErr;
}

function normalize(v) {
	let s = 0;
	for (let i = 0; i < v.length; i++) s += v[i] * v[i];
	const inv = s > 0 ? 1 / Math.sqrt(s) : 0;
	for (let i = 0; i < v.length; i++) v[i] *= inv;
	return v;
}

fs.mkdirSync(CACHE_DIR, { recursive: true });
const batches = [];
for (let i = 0; i < texts.length; i += BATCH) batches.push({ no: batches.length, start: i, items: texts.slice(i, i + BATCH) });
console.log(`[embed] batches=${batches.length} batch=${BATCH} concurrency=${CONCURRENCY}`);

let dim = 0;
let doneBatches = 0;
let doneDocs = 0;
let cursor = 0;
const t0 = Date.now();
const cachePath = (b) => path.join(CACHE_DIR, `b${String(b.no).padStart(4, "0")}.f32`);

async function worker() {
	while (true) {
		const bi = cursor++;
		if (bi >= batches.length) return;
		const b = batches[bi];
		let embs = null;
		// 断点续传：读本地缓存
		const cf = cachePath(b);
		if (fs.existsSync(cf)) {
			const prev = fs.readFileSync(cf);
			const inferredDim = prev.length / (b.items.length * 4);
			if (Number.isInteger(inferredDim) && inferredDim > 0) {
				dim = dim || inferredDim;
				if (inferredDim === dim) {
					embs = [];
					for (let k = 0; k < b.items.length; k++) {
						const v = new Float32Array(dim);
						for (let d = 0; d < dim; d++) v[d] = prev.readFloatLE((k * dim + d) * 4);
						embs.push(Array.from(v));
					}
				}
			}
		}
		if (!embs) {
			embs = await embedBatch(b.items);
			const d = embs[0].length;
			if (!dim) dim = d;
			if (d !== dim) throw new Error(`维度不一致：${d} vs ${dim}`);
			const buf = Buffer.allocUnsafe(b.items.length * dim * 4);
			for (let k = 0; k < embs.length; k++) {
				const v = normalize(Float32Array.from(embs[k]));
				for (let dd = 0; dd < dim; dd++) buf.writeFloatLE(v[dd], (k * dim + dd) * 4);
			}
			fs.writeFileSync(cf + ".tmp", buf);
			fs.renameSync(cf + ".tmp", cf);
		}
		doneBatches++;
		doneDocs += embs.length;
		if (doneBatches % 12 === 0 || doneDocs >= texts.length) {
			console.log(`[embed] ${doneDocs}/${texts.length} docs (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
		}
	}
}
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

if (!dim) throw new Error("没有拿到任何向量");
fs.mkdirSync(OUT_DIR, { recursive: true });
const binPath = path.join(OUT_DIR, "xsl-embeddings.bin");
const metaPath = path.join(OUT_DIR, "xsl-embeddings.json");
const outBuf = Buffer.allocUnsafe(texts.length * dim * 4);
for (const b of batches) {
	const prev = fs.readFileSync(cachePath(b));
	prev.copy(outBuf, b.start * dim * 4);
}
fs.writeFileSync(binPath + ".tmp", outBuf);
fs.renameSync(binPath + ".tmp", binPath);
const meta = { model: MODEL, dim, count: texts.length, built_at: new Date().toISOString(), slugs: slugOrder };
fs.writeFileSync(metaPath, JSON.stringify(meta));
fs.rmSync(CACHE_DIR, { recursive: true, force: true });
console.log(`[embed] done docs=${texts.length} dim=${dim} bytes=${outBuf.length} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
