#!/usr/bin/env node
/**
 * 小深蓝 · 全站语料离线嵌入（全能助手 P0）
 * 输入 data/xsl-corpus.json[.gz] → 调用硅基流动 BAAI/bge-m3 → 输出 data/xsl-embeddings.bin + data/xsl-embeddings.json
 * 断点续跑：data/.xsl-embed-partial.{json,bin}，完成后自动清理。
 * 用法：node scripts/embed-xsl-corpus.mjs [--corpus ...] [--batch 32] [--limit N]
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const arg = (name, def) => {
	const i = argv.indexOf(name);
	return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const CORPUS_PATH = arg("--corpus", path.join(ROOT, "data", "xsl-corpus.json.gz"));
const OUT_META = arg("--out-meta", path.join(ROOT, "data", "xsl-embeddings.json"));
const OUT_BIN = arg("--out-bin", path.join(ROOT, "data", "xsl-embeddings.bin"));
const BATCH = Math.max(1, parseInt(arg("--batch", process.env.EMBED_BATCH || "32"), 10));
const LIMIT = parseInt(arg("--limit", "0"), 10);
const BASE = (process.env.EMBED_BASE || "https://api.siliconflow.cn/v1").replace(/\/+$/, "");
const MODEL = process.env.EMBED_MODEL || "BAAI/bge-m3";
const TIMEOUT_MS = 60_000;

function loadKey() {
	if (process.env.SILICONFLOW_API_KEY) return process.env.SILICONFLOW_API_KEY.trim();
	const files = [path.join(ROOT, ".secrets", "credentials.yaml")];
	const re = /SILICONFLOW_API_KEY\s*:\s*['"]?([^'"\s\r\n]+)/;
	for (const f of files) {
		try {
			const m = fs.readFileSync(f, "utf8").match(re);
			if (m && m[1]) return m[1].trim();
		} catch {}
	}
	return "";
}

const key = loadKey();
if (!key) {
	console.error("[embed] 缺少 SILICONFLOW_API_KEY（env 或 .secrets/credentials.yaml）");
	process.exit(1);
}

function readCorpus(p) {
	const buf = fs.readFileSync(p);
	const txt = p.endsWith(".gz") ? zlib.gunzipSync(buf).toString("utf8") : buf.toString("utf8");
	return JSON.parse(txt);
}

const corpus = readCorpus(CORPUS_PATH);
let docs = corpus.docs || [];
if (LIMIT > 0) docs = docs.slice(0, LIMIT);

/* 增量模式：复用已有向量，只嵌入新增文档。
 * 语料增量更新（新增指南单元 / 新评测 / 新文章）时不必整库重嵌。 */
const INCREMENTAL = argv.includes("--incremental");
let baseIds = null;
let baseBuf = null;
let baseDim = 0;
if (INCREMENTAL && fs.existsSync(OUT_META) && fs.existsSync(OUT_BIN)) {
	try {
		const bm = JSON.parse(fs.readFileSync(OUT_META, "utf8"));
		const bd = Number(bm.dim) || 0;
		const bb = fs.readFileSync(OUT_BIN);
		if (bm.model === MODEL && bd > 0 && Array.isArray(bm.ids) && bm.ids.length && bb.length === bm.ids.length * bd * 4) {
			baseIds = bm.ids;
			baseBuf = bb;
			baseDim = bd;
			console.log("[embed] 增量模式：复用已有 " + baseIds.length + " 条向量（dim=" + baseDim + "）");
		}
	} catch (e) {
		console.warn("[embed] 增量模式读取旧索引失败，改为全量嵌入:", String(e && e.message ? e.message : e).slice(0, 120));
	}
}
if (baseIds) {
	const have = new Set(baseIds);
	const before = docs.length;
	docs = docs.filter((d) => !have.has(d.id));
	console.log("[embed] 语料 " + before + " 条，其中新增待嵌 " + docs.length + " 条");
}
if (baseIds && docs.length === 0) {
	dim = baseDim;
	buf = Buffer.alloc(0);
}
const total = docs.length;
console.log(`[embed] corpus docs=${total} model=${MODEL} batch=${BATCH}`);

const PARTIAL_META = path.join(ROOT, "data", ".xsl-embed-partial.json");
const PARTIAL_BIN = path.join(ROOT, "data", ".xsl-embed-partial.bin");

let done = 0;
let dim = 0;
let buf = null;
if (fs.existsSync(PARTIAL_META) && fs.existsSync(PARTIAL_BIN)) {
	try {
		const pm = JSON.parse(fs.readFileSync(PARTIAL_META, "utf8"));
		if (pm.count <= total && pm.count > 0) {
			done = pm.count;
			dim = pm.dim;
			buf = fs.readFileSync(PARTIAL_BIN);
			console.log(`[embed] resume from ${done}/${total} dim=${dim}`);
		}
	} catch {}
}

async function embedBatch(texts) {
	const body = JSON.stringify({ model: MODEL, input: texts, encoding_format: "float" });
	for (let attempt = 1; attempt <= 4; attempt++) {
		const ctrl = new AbortController();
		const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
		try {
			const resp = await fetch(BASE + "/embeddings", {
				method: "POST",
				signal: ctrl.signal,
				headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
				body,
			});
			if (resp.status === 429 || resp.status >= 500) {
				const t = await resp.text().catch(() => "");
				throw new Error(`HTTP ${resp.status} ${t.slice(0, 120)}`);
			}
			if (!resp.ok) {
				const t = await resp.text().catch(() => "");
				throw new Error(`HTTP ${resp.status} ${t.slice(0, 200)}`);
			}
			const j = await resp.json();
			const data = Array.isArray(j.data) ? j.data : [];
			if (data.length !== texts.length) throw new Error(`batch size mismatch ${data.length} != ${texts.length}`);
			return data.map((d) => d.embedding);
		} catch (e) {
			if (attempt >= 4) throw e;
			const wait = 1000 * Math.pow(2, attempt);
			console.warn(`[embed] retry ${attempt} after ${wait}ms: ${String(e && e.message ? e.message : e).slice(0, 120)}`);
			await new Promise((r) => setTimeout(r, wait));
		} finally {
			clearTimeout(timer);
		}
	}
	throw new Error("unreachable");
}

function normalize(vec) {
	let s = 0;
	const out = new Float32Array(vec.length);
	for (let i = 0; i < vec.length; i++) {
		const v = Number(vec[i]) || 0;
		out[i] = v;
		s += v * v;
	}
	const inv = s > 0 ? 1 / Math.sqrt(s) : 0;
	for (let i = 0; i < out.length; i++) out[i] *= inv;
	return out;
}

const t0 = Date.now();
let i = done;
while (i < total) {
	const slice = docs.slice(i, Math.min(total, i + BATCH));
	let texts = slice.map((d) => String(d.text || d.title || "").slice(0, 1100));
	let vecs;
	try {
		vecs = await embedBatch(texts);
	} catch (e) {
		if (BATCH > 1) {
			console.warn(`[embed] batch failed at ${i}, fallback single. ${String(e && e.message ? e.message : e).slice(0, 160)}`);
			vecs = [];
			for (let k = 0; k < texts.length; k++) {
				const one = await embedBatch([texts[k]]);
				vecs.push(one[0]);
			}
		} else {
			throw e;
		}
	}
	if (!dim) {
		dim = vecs[0].length;
		buf = Buffer.alloc(0);
	}
	const chunk = Buffer.alloc(vecs.length * dim * 4);
	for (let k = 0; k < vecs.length; k++) {
		const nv = normalize(vecs[k]);
		Buffer.from(nv.buffer).copy(chunk, k * dim * 4);
	}
	buf = buf ? Buffer.concat([buf, chunk]) : chunk;
	i += vecs.length;
	fs.writeFileSync(PARTIAL_BIN, buf);
	fs.writeFileSync(PARTIAL_META, JSON.stringify({ count: i, dim, model: MODEL, total }));
	const pct = ((i / total) * 100).toFixed(1);
	const sp = i - done;
	const eta = sp > 0 ? Math.round(((Date.now() - t0) / sp) * (total - i) / 1000) : 0;
	console.log(`[embed] ${i}/${total} (${pct}%) dim=${dim} eta=${eta}s`);
}

/* 完成：写最终索引 */
const ids = baseIds ? baseIds.concat(docs.map((d) => d.id)) : docs.map((d) => d.id);
const finalBuf = baseBuf ? Buffer.concat([baseBuf, buf]) : buf;
const meta = {
	model: MODEL,
	dim,
	count: ids.length,
	built_at: new Date().toISOString(),
	ids,
	sources: corpus.sources || {},
};
fs.writeFileSync(OUT_BIN, finalBuf);
fs.writeFileSync(OUT_META, JSON.stringify(meta));
try {
	fs.unlinkSync(PARTIAL_META);
	fs.unlinkSync(PARTIAL_BIN);
} catch {}
console.log(`[embed] done count=${ids.length} dim=${dim} bin=${fs.statSync(OUT_BIN).size} bytes in ${Math.round((Date.now() - t0) / 1000)}s`);