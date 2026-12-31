#!/usr/bin/env node
/**
 * 拉取官方 deepseek-harness 在固定提交上的升级迁移指南（docs/upgrade-guide/**）与持久化变更记录
 * （docs/persistence-changes/**），生成 src/data/upgrade-guides.json 供 /upgrade-guide/ 页面消费。
 *
 * 用法：GITHUB_TOKEN=... node scripts/fetch-upgrade-guides.mjs [--ref c66d095...] [--out src/data/upgrade-guides.json]
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const argv = process.argv.slice(2);
const argVal = (name, fallback = "") => {
	const i = argv.indexOf(name);
	return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const REF = argVal("--ref", "c66d0951286d8351e85186dc50d660ae2703ba4c");
const OUT = argVal("--out", "src/data/upgrade-guides.json");
const TOKEN = process.env.GITHUB_TOKEN || "";
const REPO = "deepseek-ai/deepseek-harness";
const API = `https://api.github.com/repos/${REPO}`;
const BLOB_BASE = `https://github.com/${REPO}/blob/${REF}`;
const HEADERS = {
	Accept: "application/vnd.github.raw+json",
	"User-Agent": "agidsh-guide-fetch",
	...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function api(pathname, raw = true) {
	let lastErr = "";
	for (let attempt = 0; attempt < 4; attempt++) {
		try {
			const r = await fetch(API + pathname, {
				headers: raw ? HEADERS : { ...HEADERS, Accept: "application/vnd.github+json" },
			});
			if (r.ok) return raw ? await r.text() : await r.json();
			lastErr = `HTTP ${r.status}`;
			if (r.status === 403 || r.status === 429) {
				const reset = r.headers.get("x-ratelimit-reset");
				const waitMs = reset ? Math.max(1000, Number(reset) * 1000 - Date.now()) : 5000;
				await new Promise((ok) => setTimeout(ok, Math.min(waitMs, 65000)));
				continue;
			}
		} catch (e) {
			lastErr = e?.message || String(e);
		}
		await new Promise((ok) => setTimeout(ok, 700 * (attempt + 1)));
	}
	throw new Error(`fetch failed ${pathname}: ${lastErr}`);
}

function parseFrontmatter(src) {
	const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
	if (!m) return { fm: {}, body: src };
	const fm = {};
	for (const line of m[1].split(/\r?\n/)) {
		const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
		if (!kv) continue;
		let val = kv[2].trim();
		if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
			val = val.slice(1, -1);
		}
		fm[kv[1]] = val;
	}
	return { fm, body: src.slice(m[0].length) };
}

function parseDoc(src) {
	const { fm, body } = parseFrontmatter(src);
	const lines = body.split(/\r?\n/);
	let title = "";
	const h1Idx = lines.findIndex((l) => /^#\s+/.test(l));
	if (h1Idx >= 0) title = lines[h1Idx].replace(/^#\s+/, "").trim();
	const paraAfter = (heading) => {
		const idx = lines.findIndex((l) => new RegExp(`^##\\s+${heading}\\s*$`).test(l.trim()));
		if (idx < 0) return "";
		for (let i = idx + 1; i < lines.length; i++) {
			const s = lines[i].trim();
			if (!s) continue;
			if (s.startsWith("#") || s.startsWith("<") || s.startsWith("```") || s.startsWith("- [") || s.startsWith("|")) return "";
			return s;
		}
		return "";
	};
	const overview = paraAfter("概述") || paraAfter("变更");
	const clean = (s) =>
		String(s || "")
			.replace(/\[English\][^|]*\|\s*中文/g, "")
			.replace(/\s+/g, " ")
			.trim();
	const summary = clean(fm.description && fm.description.length > 8 && !/^记录持久化类型更改/.test(fm.description) ? fm.description : overview || fm.description || "");
	return { fm, title, summary: summary.length > 200 ? summary.slice(0, 197).replace(/[，。、；：\s]+$/, "") + "…" : summary };
}

function cmpVersion(a, b) {
	const parse = (v) => {
		const s = String(v || "").replace(/^v/, "");
		const [core, pre = ""] = s.split("-");
		const nums = core.split(".").map((n) => Number(n) || 0);
		const preIds = pre ? pre.split(".").map((x) => (/^\d+$/.test(x) ? Number(x) : x)) : [];
		return { nums, preIds, hasPre: !!pre };
	};
	const A = parse(a);
	const B = parse(b);
	for (let i = 0; i < Math.max(A.nums.length, B.nums.length); i++) {
		const d = (A.nums[i] || 0) - (B.nums[i] || 0);
		if (d) return d;
	}
	if (A.hasPre !== B.hasPre) return A.hasPre ? -1 : 1;
	for (let i = 0; i < Math.max(A.preIds.length, B.preIds.length); i++) {
		const x = A.preIds[i];
		const y = B.preIds[i];
		if (x === undefined) return -1;
		if (y === undefined) return 1;
		if (typeof x === "number" && typeof y === "number") {
			if (x !== y) return x - y;
		} else {
			const c = String(x).localeCompare(String(y));
			if (c) return c;
		}
	}
	return 0;
}

async function mapLimit(items, limit, fn) {
	const out = new Array(items.length);
	let next = 0;
	const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
		for (;;) {
			const i = next++;
			if (i >= items.length) return;
			out[i] = await fn(items[i], i);
		}
	});
	await Promise.all(workers);
	return out;
}

const tree = await api(`/git/trees/${REF}?recursive=1`, false);
if (tree.truncated) throw new Error("git tree truncated");
const paths = tree.tree.filter((e) => e.type === "blob").map((e) => e.path);
const guidePaths = paths.filter((p) => /^docs\/upgrade-guide\/v[^/]+\/[^/]+\/guide\.zh\.md$/.test(p));
const persistPaths = paths.filter((p) => /^docs\/persistence-changes\/.+\.zh\.md$/.test(p) && !/README\.zh\.md$/.test(p));
console.log(`ref=${REF} guides=${guidePaths.length} persistence=${persistPaths.length}`);

const rawCache = new Map();
const getRaw = async (p) => {
	if (!rawCache.has(p)) rawCache.set(p, api(`/contents/${p.split("/").map(encodeURIComponent).join("/")}?ref=${REF}`));
	return rawCache.get(p);
};

const guideEntries = await mapLimit(guidePaths, 8, async (p) => {
	const src = await getRaw(p);
	const doc = parseDoc(src);
	const parts = p.split("/");
	const version = parts[2];
	const slug = parts[3];
	return {
		version,
		slug,
		title: doc.title || slug,
		summary: doc.summary,
		path: p,
		url: `${BLOB_BASE}/${p}`,
	};
});

const persistDocs = await mapLimit(persistPaths, 8, async (p) => {
	const src = await getRaw(p);
	const doc = parseDoc(src);
	const base = p.replace(/^docs\/persistence-changes\//, "").replace(/\.zh\.md$/, "");
	const kind = doc.fm.kind || "";
	const relMatch = /^releases\/(dsh-v.+)$/.exec(base);
	const yaml = /```yaml persistence-release[\s\S]*?```/.exec(src)?.[0] || "";
	const tag = /^\s*tag:\s*(.+)$/m.exec(yaml)?.[1]?.trim() || "";
	const fmtVer = /^\s*sessionFormatVersion:\s*(\d+)/m.exec(yaml)?.[1] || "";
	return {
		kind,
		id: relMatch ? relMatch[1] : base,
		date: /^(\d{4}-\d{2}-\d{2})/.exec(base)?.[1] || "",
		title: doc.title || base,
		summary: doc.summary,
		version: relMatch ? tag || relMatch[1] : "",
		sessionFormatVersion: fmtVer ? Number(fmtVer) : null,
		path: p,
		url: `${BLOB_BASE}/${p}`,
	};
});

const versionMap = new Map();
for (const e of guideEntries) {
	if (!versionMap.has(e.version)) versionMap.set(e.version, []);
	versionMap.get(e.version).push(e);
}
const versions = [...versionMap.entries()]
	.map(([version, entries]) => ({
		version,
		entries: entries.sort((a, b) => a.title.localeCompare(b.title, "zh-CN")),
	}))
	.sort((a, b) => cmpVersion(b.version, a.version));

const changes = persistDocs
	.filter((d) => !d.version)
	.sort((a, b) => String(b.id).localeCompare(String(a.id)))
	.map(({ version, ...rest }) => rest);
const releases = persistDocs
	.filter((d) => d.version)
	.sort((a, b) => cmpVersion(b.version, a.version));

const out = {
	ref: REF,
	generatedAt: new Date().toISOString(),
	source: `https://github.com/${REPO}/tree/${REF}/docs`,
	upgradeGuides: { total: guideEntries.length, versions },
	persistence: { total: persistDocs.length, changes, releases },
};

fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(
	`wrote ${OUT}: guides=${guideEntries.length} versions=${versions.length} persistence=${persistDocs.length} (changes=${changes.length}, releases=${releases.length})`,
);
