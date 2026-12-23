#!/usr/bin/env node
/**
 * R-02 结论卡预检（字段级可判；缺项 / 冲突 → exit 1）。
 * 检查项：
 *  1) seed/eval/AGIDSH-E-2026-*.json：每条有 conclusion = { verdict, maxCost, six{price,network,privacy,residue,versionRange,failures[3]} }
 *     - verdict ∈ install | depends | avoid；六项逐字段非空；failures 恰 3 条且互不重复
 *     - 冲突规则（FR-02-5）：结论卡不得与硬门槛 / 20 项分项矛盾（复算 total 与维度分）
 *  2) seed/eval-en/*.json：英文层同样字段齐全，verdict 与中文一致，正文不含中文字符
 *  3) data.db（存在时）：已发布非 demo 报告全部带 conclusion_json，且与 seed 一致（10/10 首屏可渲染）
 *  4) src/data/curation.ts：全部 curated 卡带一句话结论（oneLinerZh）
 * 用法：node scripts/validate-conclusion.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { computeScores, DIMS, ITEMS } from "../src/lib/eval/score.js";
import { CURATED } from "../src/data/curation.ts";

const root = process.cwd();
const errors = [];
const ok = [];
const VERDICTS = new Set(["install", "depends", "avoid"]);
const SIX_FIELDS = [
	["price", "价格/速率预期"],
	["network", "国内网络前置"],
	["privacy", "隐私默认开关"],
	["residue", "卸载残留"],
	["versionRange", "DSH 版本区间"],
];
const CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;

function checkConclusion(c, label, push, isEn = false) {
	if (!c || typeof c !== "object" || Array.isArray(c)) {
		push(`${label}: 缺 conclusion 对象`);
		return;
	}
	if (!VERDICTS.has(c.verdict)) push(`${label}: verdict 非法（${c.verdict}）`);
	if (typeof c.maxCost !== "string" || c.maxCost.trim().length < 8) push(`${label}: maxCost 缺失或过短`);
	else if (isEn && CJK.test(c.maxCost)) push(`${label}: 英文层 maxCost 含中文字符`);
	const six = c.six;
	if (!six || typeof six !== "object" || Array.isArray(six)) {
		push(`${label}: 缺 six（必答六项）`);
		return;
	}
	for (const [k, name] of SIX_FIELDS) {
		const v = six[k];
		if (typeof v !== "string" || !v.trim()) push(`${label}: 必答六项缺「${name}」（six.${k}）`);
		else if (isEn && CJK.test(v)) push(`${label}: 英文层「${name}」含中文字符`);
	}
	if (!Array.isArray(six.failures) || six.failures.length !== 3) {
		push(`${label}: six.failures 必须恰 3 条（你会遇到的三种失败）`);
	} else {
		six.failures.forEach((f, i) => {
			if (typeof f !== "string" || f.trim().length < 8) push(`${label}: six.failures[${i}] 缺失或过短`);
			else if (isEn && CJK.test(f)) push(`${label}: 英文层 six.failures[${i}] 含中文字符`);
		});
		if (new Set(six.failures.map((f) => String(f).trim())).size !== 3) push(`${label}: six.failures 三条重复`);
	}
}

function checkConflict(rep, label, push) {
	const res = rep.gateResult;
	const gateItems = Array.isArray(rep.gate?.items) ? rep.gate.items : [];
	const anyFail = gateItems.some((x) => x && x.status === "fail");
	const dims = rep.dimensions || {};
	const sc = computeScores({ dimensions: dims, gate: rep.gate });
	const dimVals = Object.values(sc.dims || {}).filter((v) => v != null);
	let minItem = null;
	for (const d of DIMS) {
		for (const k of ITEMS[d]) {
			const s = dims[d]?.items?.[k]?.score;
			if (typeof s === "number" && (minItem == null || s < minItem)) minItem = s;
		}
	}
	const v = rep.conclusion?.verdict;
	if (v === "install") {
		if (res === "risk" || res === "unavailable") push(`${label}: 冲突 — gateResult=${res} 却 verdict=install`);
		if (anyFail) push(`${label}: 冲突 — 硬门槛有 fail 却 verdict=install`);
		if (sc.total == null || sc.total < 3.5) push(`${label}: 冲突 — 总分 ${sc.total} < 3.5 却 verdict=install`);
		if (dimVals.some((x) => x < 3.0)) push(`${label}: 冲突 — 存在维度分 < 3.0 却 verdict=install`);
		if (minItem != null && minItem <= 2.5) push(`${label}: 冲突 — 存在子项分 ${minItem} ≤ 2.5 却 verdict=install`);
	}
	if (v === "avoid") {
		const low = (sc.total != null && sc.total < 3.0) || res === "risk" || res === "unavailable" || anyFail;
		if (!low) push(`${label}: 冲突 — 无低分（<3.0）或硬门槛失败却 verdict=avoid`);
	}
}

// ---------- 1) 中文 seed ----------
const evalDir = path.join(root, "seed", "eval");
const zhFiles = fs.existsSync(evalDir)
	? fs.readdirSync(evalDir).filter((f) => /^AGIDSH-E-2026-\d+\.json$/.test(f)).sort()
	: [];
const zhByCode = new Map();
const dist = { install: 0, depends: 0, avoid: 0 };
let conflictCount = 0;
for (const f of zhFiles) {
	const code = f.replace(/\.json$/, "");
	let rep;
	try {
		rep = JSON.parse(fs.readFileSync(path.join(evalDir, f), "utf8"));
	} catch (e) {
		errors.push(`${f}: JSON 解析失败 ${e.message}`);
		continue;
	}
	zhByCode.set(code, rep);
	const before = errors.length;
	checkConclusion(rep.conclusion, code, (m) => errors.push(m));
	if (rep.isDemo !== true) {
		checkConflict(rep, code, (m) => {
			conflictCount++;
			errors.push(m);
		});
		if (errors.length === before && VERDICTS.has(rep.conclusion?.verdict)) dist[rep.conclusion.verdict]++;
	}
}
ok.push(`中文 seed: ${zhFiles.length} 条均有 conclusion 且六项字段级齐全（verdict: install ${dist.install} / depends ${dist.depends} / avoid ${dist.avoid}）`);
ok.push(`冲突规则: 复算 20 项分项与硬门槛，结论卡冲突 ${conflictCount} 例`);

// ---------- 2) 英文 seed ----------
const enDir = path.join(root, "seed", "eval-en");
let enCount = 0;
for (const code of zhByCode.keys()) {
	const p = path.join(enDir, code + ".json");
	if (!fs.existsSync(p)) {
		errors.push(`${code}: 缺英文译文 seed/eval-en/${code}.json`);
		continue;
	}
	let en;
	try {
		en = JSON.parse(fs.readFileSync(p, "utf8"));
	} catch (e) {
		errors.push(`${code}: 英文 JSON 解析失败 ${e.message}`);
		continue;
	}
	checkConclusion(en.conclusion, `${code}(en)`, (m) => errors.push(m), true);
	if (en.conclusion?.verdict !== zhByCode.get(code).conclusion?.verdict) {
		errors.push(`${code}(en): verdict 与中文层不一致`);
	}
	enCount++;
}
ok.push(`英文层: ${enCount}/${zhByCode.size} 条 conclusion 字段齐全、verdict 一致、无中文字符`);

// ---------- 3) DB 一致性（可选） ----------
const dbPath = process.env.EMDASH_DB_PATH || path.join(root, "data.db");
if (fs.existsSync(dbPath)) {
	let db = null;
	try {
		db = new DatabaseSync(dbPath, { readOnly: true });
		const hasTable = db.prepare("SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='ec_eval_reports'").get();
		if (!hasTable) {
			errors.push("data.db 缺 ec_eval_reports 表（先跑 npm run seed:eval）");
		} else {
			const cols = db.prepare("PRAGMA table_info(ec_eval_reports)").all().map((c) => c.name);
			if (!cols.includes("conclusion_json")) {
				errors.push("data.db 的 ec_eval_reports 缺 conclusion_json 列（先跑 npm run seed:eval 补列）");
			} else {
				const rows = db
					.prepare("SELECT eval_code, conclusion_json FROM ec_eval_reports WHERE status='published' AND is_demo=0 AND deleted_at IS NULL")
					.all();
				const withC = rows.filter((r) => {
					try {
						return !!JSON.parse(r.conclusion_json || "null");
					} catch {
						return false;
					}
				});
				ok.push(`DB: 已发布真实报告 ${rows.length} 条，带 conclusion ${withC.length}/${rows.length}`);
				for (const r of rows) {
					const seed = zhByCode.get(r.eval_code);
					if (!seed) continue;
					let dbc = null;
					try {
						dbc = JSON.parse(r.conclusion_json || "null");
					} catch {}
					if (JSON.stringify(dbc) !== JSON.stringify(seed.conclusion || null)) {
						errors.push(`DB ${r.eval_code}: conclusion_json 与 seed 不一致（重新跑 seed:eval --publish）`);
					}
				}
				if (rows.length && withC.length !== rows.length) errors.push(`DB: ${rows.length - withC.length} 条已发布报告缺 conclusion_json`);
			}
		}
	} catch (e) {
		errors.push(`data.db 读取失败: ${e.message}`);
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
}

// ---------- 4) 精选卡一句话 ----------
{
	const curated = CURATED.filter((c) => c.status === "curated");
	const missing = curated.filter((c) => !String(c.oneLinerZh || "").trim());
	if (missing.length) errors.push(`curation.ts: ${missing.length} 张精选卡缺一句话结论（${missing.slice(0, 5).map((c) => c.slug).join(", ")}）`);
	ok.push(`精选卡: ${curated.length} 张 curated 全部带一句话结论（oneLinerZh）`);
}

for (const l of ok) console.log(`  ✓ ${l}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(`\nvalidate-conclusion: ${errors.length ? `${errors.length} error(s)` : "0 errors"}`);
if (errors.length) process.exit(1);
