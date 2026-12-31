#!/usr/bin/env node
/**
 * 指南事实漂移巡检（16 号方案第 5.7 节，供 Wave 0 离线测试与后续 cron 使用）。
 * 只检测、不改事实、不改分数、不自动降分：
 *   1) 比对 GitHub 最新 Release tag 与 sources.lock.json 基准 tag 是否出现新版本；
 *   2) 对锁定过的官方文件用 Contents API 读取当前 blob SHA（免下载全文），与锁定值比较；
 *   3) 输出报告 latest.json，列出受影响 unit / factId 与 needsReview 单元清单。
 *
 * 用法：
 *   node scripts/guide-fact-drift.mjs [--offline] [--out <path>]
 *   环境变量 GITHUB_TOKEN 可选：设置后走认证配额，避免 60 次/小时的匿名限流。
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const args = process.argv.slice(2);
const offline = args.includes("--offline");
const factsOnly = args.includes("--facts-only");
const outIdx = args.indexOf("--out");
const outPath = path.resolve(root, outIdx !== -1 && args[outIdx + 1] ? args[outIdx + 1] : "deliverables/ops/guide-drift/latest.json");

const lockPath = path.join(root, "src/data/guide/sources.lock.json");
const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
const repo = lock.repo;

async function fetchJson(url) {
	const headers = {
		"User-Agent": "AGIDSH-guide-fact-drift",
		Accept: "application/vnd.github+json",
	};
	// 可选：设置 GITHUB_TOKEN 走认证配额（锁文件超过 60 个文件时未认证会被限流）
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const res = await fetch(url, {
		headers,
		signal: AbortSignal.timeout(20000),
	});
	if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
	return res.json();
}

// 收集单元中引用官方文件路径的 factIds，用于精准定位受影响事实
const unitDir = path.join(root, "src/data/guide/units");
const pathToFacts = new Map();
const unitFacts = [];
if (fs.existsSync(unitDir)) {
	for (const f of fs.readdirSync(unitDir).filter((x) => x.endsWith(".ts"))) {
		const mod = await import(pathToFileURL(path.join(unitDir, f)).href);
		const unit = mod.UNIT || mod.default;
		if (!unit?.facts) continue;
		for (const fact of unit.facts) {
			unitFacts.push([fact, unit.meta.unitId]);
			if (!fact.sourcePath) continue;
			if (!pathToFacts.has(fact.sourcePath)) pathToFacts.set(fact.sourcePath, []);
			pathToFacts.get(fact.sourcePath).push({ unitId: unit.meta.unitId, factId: fact.id });
		}
	}
}

// 事实级比对（离线可用）：未标 historical 的官方文档/源码事实必须与 sources.lock.json 一致
const factDrift = [];
for (const [f, unitId] of unitFacts) {
	if (f.evidenceType !== "official-doc" && f.evidenceType !== "official-source") continue;
	if (!/github\.com\/deepseek-ai\/deepseek-harness\/blob\//.test(f.sourceUrl || "")) continue;
	if (f.historical) continue;
	const locked = f.sourcePath ? lock.files?.[f.sourcePath] : null;
	if (!locked) {
		factDrift.push({ unitId, factId: f.id, type: "unlocked", sourcePath: f.sourcePath || null });
		continue;
	}
	const base = lock.baselines?.[locked.baseline] || {};
	const commit = (String(f.sourceUrl || "").match(/\/blob\/([0-9a-f]{40})\//) || [])[1];
	const wantVersion = String(base.tag || "").replace(/^dsh-v/, "");
	if (!commit || commit !== base.commit) factDrift.push({ unitId, factId: f.id, type: "commit-mismatch", expected: base.commit, actual: commit || null });
	if (f.blobSha !== locked.blobSha) factDrift.push({ unitId, factId: f.id, type: "blob-mismatch", expected: locked.blobSha, actual: f.blobSha || null });
	if (wantVersion && f.version !== wantVersion) factDrift.push({ unitId, factId: f.id, type: "version-mismatch", expected: wantVersion, actual: f.version });
}

const report = {
	checkedAt: new Date().toISOString(),
	mode: factsOnly ? "facts-only" : offline ? "offline-simulated" : "github-api",
	repo,
	latestReleaseTag: null,
	latestPrereleaseTag: null,
	latestStableTag: null,
	newReleaseDetected: false,
	changedFiles: [],
	unchangedFiles: [],
	errors: [],
	needsReviewUnits: [],
	factDrift,
};

let degraded = false;
try {
	if (factsOnly) {
		// 仅做事实级比对，不访问网络
	} else if (offline) {
		// 离线模拟：故意把第一个文件的 SHA 模拟为已变更，验证影响面映射正确
		const paths = Object.keys(lock.files || {});
		report.latestReleaseTag = Object.values(lock.baselines || {})[0]?.tag || null;
		paths.forEach((p, idx) => {
			const locked = lock.files[p].blobSha;
			const current = idx === 0 ? "0".repeat(40) : locked;
			if (current !== locked) {
				report.changedFiles.push({ path: p, lockedBlobSha: locked, currentBlobSha: current, affected: pathToFacts.get(p) || [] });
			} else {
				report.unchangedFiles.push(p);
			}
		});
	} else {
		// 官方仓库大量发布 prerelease，/releases/latest 会返回 404，改用列表取最新非草稿发布
		const rels = await fetchJson(`https://api.github.com/repos/${repo}/releases?per_page=20`);
		const nonDraft = (Array.isArray(rels) ? rels : []).filter((r) => !r.draft);
		const sorted = nonDraft.sort((a, b) => String(b.published_at || b.created_at || "").localeCompare(String(a.published_at || a.created_at || "")));
		const latestAny = sorted[0] || null;
		const latestPre = sorted.find((r) => r.prerelease) || null;
		const latestStable = sorted.find((r) => !r.prerelease) || null;
		report.latestReleaseTag = latestAny?.tag_name || null;
		report.latestPrereleaseTag = latestPre?.tag_name || null;
		report.latestStableTag = latestStable?.tag_name || null;
		const lockedTags = Object.values(lock.baselines || {}).map((b) => b.tag);
		report.newReleaseDetected = !!report.latestReleaseTag && !lockedTags.includes(report.latestReleaseTag);
		for (const [p, meta] of Object.entries(lock.files || {})) {
			try {
				// 对比锁定基线 tag 下 blobSha 与最新发布 tag 下同一文件 blobSha
				const head = await fetchJson(`https://api.github.com/repos/${repo}/contents/${encodeURIComponent(p).replace(/%2F/g, "/")}?ref=${encodeURIComponent(report.latestReleaseTag || meta.tag)}`);
				const currentSha = head.sha;
				if (currentSha !== meta.blobSha) {
					report.changedFiles.push({ path: p, lockedBaselineTag: meta.tag, lockedBlobSha: meta.blobSha, currentBlobSha: currentSha, compareRef: report.latestReleaseTag, affected: pathToFacts.get(p) || [] });
				} else {
					report.unchangedFiles.push(p);
				}
			} catch (e) {
				report.errors.push(`${p}: ${e.message}`);
				degraded = true;
			}
		}
	}
} catch (e) {
	report.errors.push(String(e.message || e));
	degraded = true;
}

const unitsNeed = new Set();
for (const c of report.changedFiles) for (const a of c.affected) unitsNeed.add(a.unitId);
report.needsReviewUnits = [...unitsNeed];
report.degraded = degraded;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
console.log(`guide-fact-drift (${report.mode}): changed=${report.changedFiles.length}, factDrift=${report.factDrift.length}, needsReviewUnits=${report.needsReviewUnits.join(",") || "(none)"}, degraded=${report.degraded} -> ${outPath}`);
if (args.includes("--strict") && (degraded || report.factDrift.length > 0)) process.exit(2);
