#!/usr/bin/env node
/**
 * 官方中文文档覆盖面巡检（指南 P2 机制）：对比 deepseek-harness 仓库指定 ref 的 .zh.md 文档树
 * 与 sources.lock.json 锁定的来源、各课件单元引用的 sourcePath，输出「尚未锁定」的新增中文文档清单，
 * 用于判断新版本是否出现需要补课件节/事实的新文档。只读巡检，不修改任何站点文件。
 *
 * 用法：
 *   GITHUB_TOKEN=... node scripts/guide-doc-coverage.mjs [--ref <sha|tag>] [--out <path>] [--list]
 *   环境变量 GITHUB_TOKEN 可选：设置后走认证配额，避免匿名限流。
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const argVal = (n, d = "") => {
	const i = args.indexOf(`--${n}`);
	return i >= 0 ? args[i + 1] ?? d : d;
};
const ref = argVal("ref");
const outPath = argVal("out");
const listAll = args.includes("--list");

const lock = JSON.parse(fs.readFileSync(path.join(root, "src/data/guide/sources.lock.json"), "utf8"));
const repo = lock.repo || "deepseek-ai/deepseek-harness";
const locked = new Set(Object.keys(lock.files || {}));

const unitDir = path.join(root, "src/data/guide/units");
const unitPaths = new Map();
if (fs.existsSync(unitDir)) {
	for (const f of fs.readdirSync(unitDir).filter((x) => x.endsWith(".ts")).sort()) {
		const s = fs.readFileSync(path.join(unitDir, f), "utf8");
		for (const m of s.matchAll(/"sourcePath":\s*"([^"]+)"/g)) {
			if (!unitPaths.has(m[1])) unitPaths.set(m[1], []);
			unitPaths.get(m[1]).push(f.replace(/\.ts$/, ""));
		}
	}
}

const headers = { "User-Agent": "AGIDSH-guide-doc-coverage", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
async function getJson(url) {
	const r = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
	if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
	return r.json();
}

const target = ref || "HEAD";
const commit = await getJson(`https://api.github.com/repos/${repo}/commits/${target}`);
const tree = await getJson(`https://api.github.com/repos/${repo}/git/trees/${commit.sha}?recursive=1`);
if (tree.truncated) console.error("warn: git tree truncated by GitHub API");
const zhDocs = tree.tree
	.filter((e) => e.type === "blob" && (e.path.endsWith(".zh.md") || e.path.endsWith(".zh.mdx")))
	.map((e) => e.path)
	.filter((p) => !/^\.agents\//.test(p));
const allBlobs = new Set(tree.tree.filter((e) => e.type === "blob").map((e) => e.path));
const unlocked = zhDocs.filter((p) => !locked.has(p));
const removed = [...locked].filter((p) => !allBlobs.has(p));
const untrackedUnitRefs = [...unitPaths.keys()].filter((p) => !/^https?:/.test(p) && !locked.has(p));

const byArea = {};
for (const p of unlocked) {
	const seg = p.split("/");
	const area = seg.length > 2 ? seg.slice(0, 2).join("/") : "(root)";
	(byArea[area] ||= []).push(p);
}

const report = {
	ref: commit.sha,
	checkedAt: new Date().toISOString(),
	zhDocs: zhDocs.length,
	locked: zhDocs.filter((p) => locked.has(p)).length,
	unlocked: unlocked.length,
	removedFromUpstream: removed,
	untrackedUnitRefs: untrackedUnitRefs.map((p) => ({ path: p, units: unitPaths.get(p) })),
	byArea,
};
if (outPath) {
	const abs = path.resolve(root, outPath);
	fs.mkdirSync(path.dirname(abs), { recursive: true });
	fs.writeFileSync(abs, JSON.stringify(report, null, 2) + "\n");
}
console.log(
	JSON.stringify({
		ref: commit.sha,
		zhDocs: report.zhDocs,
		locked: report.locked,
		unlocked: report.unlocked,
		removed: removed.length,
		untrackedUnitRefs: untrackedUnitRefs.length,
		out: outPath || undefined,
	}),
);
for (const [area, list] of Object.entries(byArea).sort((a, b) => b[1].length - a[1].length)) {
	console.log(`  ${String(list.length).padStart(3)} ${area}`);
}
if (removed.length) {
	console.log("removed from upstream (still locked):");
	for (const p of removed) console.log("  - " + p);
}
if (untrackedUnitRefs.length) {
	console.log("unit sourcePath not in lock:");
	for (const p of untrackedUnitRefs) console.log(`  ? ${p} <- ${unitPaths.get(p).join(", ")}`);
}
if (listAll) {
	console.log("unlocked zh docs:");
	for (const p of unlocked) console.log("  + " + p);
}
