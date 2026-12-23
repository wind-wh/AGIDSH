#!/usr/bin/env node
/**
 * R-05 预检脚本「标注检查」：凡出现「实测」的内容必须带证据字段，缺项返回非零。
 * 检查项：
 *  1) seed/eval/AGIDSH-E-2026-*.json：dshVersion / environment / evaluatedAt / versionEvaluated / tests / evaluators
 *  2) src/data/evidence.ts：每条评测都有跑次记录，且 note 系列不把单轮写成 3 次重复
 *  3) src/data/plays.ts：每篇都有 e2eTested 标记；e2eTested:false 的文章不得出现 level:"tested"
 *  4) src/data/troubleshooting.ts：每条有 verifiedAt + level；条数 ≥ 20
 *  5) src/data/cleanup.ts：CL-01..CL-05 齐全；实证卡必须有 evalCode + versionEvaluated + traceRef
 * 用法：node scripts/validate-evidence.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warns = [];
const ok = [];

function read(rel) {
	return fs.readFileSync(path.join(root, rel), "utf8");
}

// 1) eval seeds
{
	const dir = path.join(root, "seed", "eval");
	const files = fs.existsSync(dir)
		? fs.readdirSync(dir).filter((f) => /^AGIDSH-E-2026-\d+\.json$/.test(f)).sort()
		: [];
	if (!files.length) errors.push("seed/eval 下没有 AGIDSH-E-2026-*.json");
	let checked = 0;
	for (const f of files) {
		let d;
		try {
			d = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
		} catch (e) {
			errors.push(`${f}: JSON 解析失败 ${e.message}`);
			continue;
		}
		const need = ["evalCode", "pluginRef", "versionEvaluated", "dshVersion", "environment", "evaluatedAt", "method", "tests", "evaluators"];
		for (const k of need) {
			const v = d[k];
			if (v == null || v === "" || (Array.isArray(v) && v.length === 0)) errors.push(`${f}: 缺字段 ${k}（实测内容必须带环境块）`);
		}
		if (d.tests && !Array.isArray(d.tests)) errors.push(`${f}: tests 不是数组`);
		if (d.evaluators && Array.isArray(d.evaluators) && d.evaluators.length === 0) errors.push(`${f}: evaluators 为空`);
		const text = `${d.summary || ""}${d.userSummary || ""}`;
		if (text.includes("实测") && !d.environment) errors.push(`${f}: 出现「实测」但无 environment`);
		if (d.evalCode && f.indexOf(d.evalCode) === -1) warns.push(`${f}: evalCode ${d.evalCode} 与文件名不一致`);
		checked++;
	}
	ok.push(`eval seeds: ${checked} 条均有环境块（dshVersion/environment/evaluatedAt/versionEvaluated/tests/evaluators）`);
}

// 2) evidence.ts runs map
{
	const src = read("src/data/evidence.ts");
	const codes = [...src.matchAll(/"(AGIDSH-E-2026-\d+)"/g)].map((m) => m[1]);
	const uniq = new Set(codes);
	for (let i = 1; i <= 10; i++) {
		const c = `AGIDSH-E-2026-${String(i).padStart(4, "0")}`;
		if (!uniq.has(c)) errors.push(`src/data/evidence.ts: 缺 ${c} 的跑次记录`);
	}
	if (src.includes("各 3 次重复") || src.includes("3 runs each")) errors.push("src/data/evidence.ts: 不得写「各 3 次重复」");
	ok.push(`evidence runs: ${uniq.size} 条跑次记录`);
}

// 3) plays.ts
{
	const src = read("src/data/plays.ts");
	// 以 slug: "..." 作为文章块起点
	const starts = [...src.matchAll(/\n\t\tslug:\s*"([^"]+)"/g)].map((m) => ({ slug: m[1], idx: m.index }));
	for (let i = 0; i < starts.length; i++) {
		const block = src.slice(starts[i].idx, i + 1 < starts.length ? starts[i + 1].idx : src.length);
		const slug = starts[i].slug;
		const m = block.match(/e2eTested:\s*(true|false)/);
		if (!m) {
			errors.push(`plays.ts ${slug}: 缺 e2eTested 标记（true=端到端实跑 / false=路线汇编）`);
			continue;
		}
		const tested = m[1] === "true";
		if (!tested && /level:\s*"tested"/.test(block)) {
			errors.push(`plays.ts ${slug}: e2eTested:false 但仍出现 level:"tested"（应降为 experience）`);
		}
	}
	ok.push(`plays: ${starts.length} 篇均带 e2eTested 标记，无 未实跑却标 tested 的条目`);
}

// 4) troubleshooting.ts
{
	const src = read("src/data/troubleshooting.ts");
	const body = src.slice(src.indexOf("export const TROUBLES"));
	const starts = [...body.matchAll(/\n\t\tid:\s*"(T\d+)"/g)].map((m) => ({ id: m[1], idx: m.index }));
	if (starts.length < 20) errors.push(`troubleshooting.ts: 仅有 ${starts.length} 条（应 ≥ 20）`);
	for (let i = 0; i < starts.length; i++) {
		const block = body.slice(starts[i].idx, i + 1 < starts.length ? body.slice(starts[i + 1].idx).length + starts[i + 1].idx - 1 : body.length);
		// 上面切片写法保守：统一用 next idx 或末尾
		const end = i + 1 < starts.length ? starts[i + 1].idx : body.length;
		const b = body.slice(starts[i].idx, end);
		if (!/verifiedAt:\s*"\d{4}-\d{2}-\d{2}"/.test(b)) errors.push(`troubleshooting.ts ${starts[i].id}: 缺 verifiedAt`);
		if (!/level:\s*"(official|tested|experience)"/.test(b)) errors.push(`troubleshooting.ts ${starts[i].id}: 缺 level`);
	}
	ok.push(`troubleshooting: ${starts.length} 条均有 verifiedAt + level`);
}

// 5) cleanup cards
{
	const src = read("src/data/cleanup.ts");
	const ids = [...src.matchAll(/id:\s*"(CL-\d+)"/g)].map((m) => m[1]);
	for (let i = 1; i <= 5; i++) {
		const id = `CL-0${i}`;
		if (!ids.includes(id)) errors.push(`cleanup.ts: 缺清理卡 ${id}`);
	}
	const blocks = src.split(/\n\t\{\n\t\tid:\s*"/).slice(1);
	let empirical = 0;
	for (const raw of blocks) {
		const block = "\t\tid: \"" + raw;
		const id = (block.match(/id:\s*"(CL-\d+)"/) || [])[1] || "?";
		if (/generic:\s*true/.test(block)) continue;
		empirical++;
		for (const k of ["evalCode", "versionEvaluated", "traceRef"]) {
			if (!new RegExp(`${k}:\\s*"`).test(block)) errors.push(`cleanup.ts ${id}: 实证卡缺 ${k}`);
		}
	}
	ok.push(`cleanup cards: ${ids.length} 张（实证 ${empirical} + 通用 ${ids.length - empirical}）`);
}

for (const l of ok) console.log(`  ✓ ${l}`);
for (const w of warns) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(`\nvalidate-evidence: ${errors.length ? `${errors.length} error(s)` : "0 errors"}${warns.length ? `, ${warns.length} warning(s)` : ""}`);
if (errors.length) process.exit(1);
