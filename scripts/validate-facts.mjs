#!/usr/bin/env node
/**
 * 硬规定 12 预检（信息摘要/事实字段级可判）：缺项或出现废止字段 → exit 1。
 *  1) seed/eval/AGIDSH-E-2026-*.json：每条有 facts = { maxCost, six{price,network,privacy,residue,versionRange,failures[3]} }
 *     - 六项逐字段非空；failures 恰 3 条且互不重复；不得出现 verdict / fitFor / notFitFor / advice / alternatives / conclusion
 *  2) seed/eval-en/*.json：英文层同样字段齐全且不含中文字符
 *  3) data.db（存在时）：已发布非 demo 报告全部带 facts_json，且与 seed 一致（10/10 首屏可渲染）
 *  4) seed/eval/_TEMPLATE.json：模板无废止字段、含 facts 占位
 * 用法：node scripts/validate-facts.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const root = process.cwd();
const errors = [];
const ok = [];
const SIX_FIELDS = [
	["price", "价格/速率预期"],
	["network", "国内网络前置"],
	["privacy", "隐私默认开关"],
	["residue", "卸载残留"],
	["versionRange", "DSH 版本区间"],
];
const LEGACY = ["fitFor", "notFitFor", "advice", "alternatives", "conclusion", "verdict", "verdicts"];
const CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;

function checkLegacy(obj, label) {
	for (const k of LEGACY) {
		if (Object.prototype.hasOwnProperty.call(obj, k)) errors.push(`${label}: 出现已废止字段 ${k}（硬规定 12）`);
	}
}

function checkFacts(c, label, isEn = false) {
	if (!c || typeof c !== "object" || Array.isArray(c)) {
		errors.push(`${label}: 缺 facts 对象`);
		return;
	}
	checkLegacy(c, label);
	if (typeof c.maxCost !== "string" || c.maxCost.trim().length < 8) errors.push(`${label}: maxCost 缺失或过短`);
	else if (isEn && CJK.test(c.maxCost)) errors.push(`${label}: 英文层 maxCost 含中文字符`);
	const six = c.six;
	if (!six || typeof six !== "object" || Array.isArray(six)) {
		errors.push(`${label}: 缺 six（装前事实清单）`);
		return;
	}
	for (const [k, name] of SIX_FIELDS) {
		const v = six[k];
		if (typeof v !== "string" || !v.trim()) errors.push(`${label}: 事实清单缺「${name}」（six.${k}）`);
		else if (isEn && CJK.test(v)) errors.push(`${label}: 英文层「${name}」含中文字符`);
	}
	if (!Array.isArray(six.failures) || six.failures.length !== 3) {
		errors.push(`${label}: six.failures 必须恰 3 条（实测到的三种失败）`);
	} else {
		six.failures.forEach((f, i) => {
			if (typeof f !== "string" || f.trim().length < 8) errors.push(`${label}: six.failures[${i}] 缺失或过短`);
			else if (isEn && CJK.test(f)) errors.push(`${label}: 英文层 six.failures[${i}] 含中文字符`);
		});
		if (new Set(six.failures.map((f) => String(f).trim())).size !== 3) errors.push(`${label}: six.failures 三条重复`);
	}
}

// ---------- 1) 中文 seed ----------
const evalDir = path.join(root, "seed", "eval");
const zhFiles = fs.existsSync(evalDir)
	? fs.readdirSync(evalDir).filter((f) => /^AGIDSH-E-2026-\d+\.json$/.test(f)).sort()
	: [];
const zhByCode = new Map();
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
	checkLegacy(rep, code);
	if (rep.isDemo !== true) checkFacts(rep.facts, code);
}
ok.push(`中文 seed: ${zhFiles.length} 条均有 facts（maxCost + 六项事实 + 3 条失败），废止字段 0 处`);

// 模板
{
	const tp = path.join(evalDir, "_TEMPLATE.json");
	if (!fs.existsSync(tp)) errors.push("缺 seed/eval/_TEMPLATE.json");
	else {
		const d = JSON.parse(fs.readFileSync(tp, "utf8"));
		checkLegacy(d, "_TEMPLATE");
		if (!d.facts || !d.facts.six) errors.push("_TEMPLATE.json: 缺 facts 占位（新报告必须按 facts 模板写）");
		else ok.push("模板: _TEMPLATE.json 含 facts 占位且无废止字段");
	}
}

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
	checkLegacy(en, `${code}(en)`);
	if (en.isDemo !== true) checkFacts(en.facts, `${code}(en)`, true);
	enCount++;
}
ok.push(`英文层: ${enCount}/${zhByCode.size} 条 facts 字段齐全、无中文字符`);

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
			if (!cols.includes("facts_json")) {
				errors.push("data.db 的 ec_eval_reports 缺 facts_json 列（先跑 npm run seed:eval 补列）");
			} else {
				const rows = db
					.prepare("SELECT eval_code, facts_json FROM ec_eval_reports WHERE status='published' AND is_demo=0 AND deleted_at IS NULL")
					.all();
				const withF = rows.filter((r) => {
					try {
						return !!JSON.parse(r.facts_json || "null");
					} catch {
						return false;
					}
				});
				ok.push(`DB: 已发布真实报告 ${rows.length} 条，带 facts ${withF.length}/${rows.length}`);
				for (const r of rows) {
					const seed = zhByCode.get(r.eval_code);
					if (!seed) continue;
					let dbf = null;
					try {
						dbf = JSON.parse(r.facts_json || "null");
					} catch {}
					if (JSON.stringify(dbf) !== JSON.stringify(seed.facts || null)) {
						errors.push(`DB ${r.eval_code}: facts_json 与 seed 不一致（重新跑 seed:eval --publish）`);
					}
				}
				if (rows.length && withF.length !== rows.length) errors.push(`DB: ${rows.length - withF.length} 条已发布报告缺 facts_json`);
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

for (const l of ok) console.log(`  ✓ ${l}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(`\nvalidate-facts: ${errors.length ? `${errors.length} error(s)` : "0 errors"}`);
if (errors.length) process.exit(1);
