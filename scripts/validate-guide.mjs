#!/usr/bin/env node
/**
 * 指南重做门禁校验器（16 号方案第 5.6 节）。
 * 检查项：Schema、事实闭环（factRef/ref/evidencePath）、SEO 唯一与长度、去 AI 味 Lint、
 * 硬规定 12（动态读取 validate-copy.mjs 的 ZH 禁词表）、动态统计令牌与数字硬抄检查、
 * URL/301/410/内链规则、交互积木结构（含 T1 状态机无死胡同遍历）、hub 防薄页。
 *
 * 用法：
 *   node scripts/validate-guide.mjs [--pack <facts-pack.json>] [--selftest]
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SECTION_KEYS = new Set(["install", "use", "plugins", "develop", "arch", "reference"]);
const SURFACES = new Set(["desktop", "web-cli", "python-sdk", "index-service", "cross"]);
const EVIDENCE_TYPES = new Set(["official-doc", "official-source", "official-release", "site-db", "local-run", "screenshot"]);
const TEMPLATES = new Set(["T1", "T2", "T3", "T4", "T5", "Q1"]);
const ACTS = new Set(["起", "承", "转", "合"]);
const AI_BANNED = ["这组的看点", "热赛道", "头部集中", "真正有意思的问题", "洗稿", "地基词", "组装词", "干活词", "值得收藏", "闭眼装", "必装", "首选", "最佳"];
const CORE_NOUNS = ["桌面客户端", "卸载", "配置", "索引", "Web UI", "术语", "CLI", "部署", "代理", "模式", "权限", "定时", "记忆", "MCP", "Python", "GitHub", "Computer", "插件", "服务", "工具", "Cordis", "适配器", "测试", "架构", "循环", "效应", "seam", "流水线", "子系统", "手册", "导入", "评审", "定位", "对照", "接口"];
const LEGACY_FIELD_KEYS = new Set(["fitFor", "notFitFor", "advice", "alternatives", "verdict", "verdicts", "fitForZh", "notFitForZh", "mustHave", "verdictZh"]);

function cjkCount(s) {
	return (String(s || "").match(/[\u4e00-\u9fa5]/g) || []).length;
}
function stripInlineCode(s) {
	return String(s || "").replace(/`[^`]*`/g, "");
}
function localToday() {
	const now = new Date();
	return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** 解析 scripts/copy-rules.mjs 的 ZH 与 ZH_PHRASES（单一规则源），供课件门禁复用 */
function parseArrayLiteral(src, marker, label) {
	const start = src.indexOf(marker);
	if (start === -1) throw new Error(`无法从 copy-rules.mjs 读取 ${label}`);
	let depth = 0, end = -1;
	for (let i = src.indexOf("[", start); i < src.length; i++) {
		if (src[i] === "[") depth++;
		else if (src[i] === "]") { depth--; if (depth === 0) { end = i + 1; break; } }
	}
	const raw = src.slice(src.indexOf("[", start), end).replace(/\/\/[^\n]*/g, "");
	return JSON.parse(raw.replace(/,\s*]/g, "]"));
}

export function loadHardRule12Words(root) {
	const file = path.join(root, "scripts/copy-rules.mjs");
	const src = fs.readFileSync(file, "utf8");
	return [...parseArrayLiteral(src, "const ZH = [", "ZH"), ...parseArrayLiteral(src, "const ZH_PHRASES = [", "ZH_PHRASES")];
}

export function loadStatTokenNames(root) {
	const file = path.join(root, "src/data/guide/stats-tokens.ts");
	const src = fs.readFileSync(file, "utf8");
	const start = src.indexOf("STAT_TOKEN_NAMES = [");
	if (start === -1) throw new Error("stats-tokens.ts 缺少 STAT_TOKEN_NAMES");
	const a = src.indexOf("[", start), b = src.indexOf("]", a);
	return JSON.parse(src.slice(a, b + 1).replace(/,\s*]/g, "]"));
}

function resolveRefPath(ref, ssotMap) {
	const parts = String(ref || "").split(".");
	if (!parts.length || parts[0] === "") return undefined;
	let cur = ssotMap[parts[0]];
	for (let i = 1; i < parts.length && cur !== undefined && cur !== null; i++) cur = cur[parts[i]];
	return cur;
}

function walkStrings(obj, visit, pathStr = "$", keyName = "") {
	if (typeof obj === "string") {
		visit(obj, pathStr, keyName);
	} else if (Array.isArray(obj)) {
		obj.forEach((v, i) => walkStrings(v, visit, `${pathStr}[${i}]`, keyName));
	} else if (obj && typeof obj === "object") {
		for (const k of Object.keys(obj)) walkStrings(obj[k], visit, `${pathStr}.${k}`, k);
	}
}

function walkKeys(obj, visit, pathStr = "$") {
	if (Array.isArray(obj)) {
		obj.forEach((v, i) => walkKeys(v, visit, `${pathStr}[${i}]`));
	} else if (obj && typeof obj === "object") {
		for (const k of Object.keys(obj)) {
			visit(k, `${pathStr}.${k}`, obj[k]);
			walkKeys(obj[k], visit, `${pathStr}.${k}`);
		}
	}
}

function checkT1Body(body, ctx, err) {
	const p = ctx.pathPrefix + ".body";
	if (!body || typeof body !== "object") return err("t1-schema", `${p} 缺少状态机对象`);
	const states = Array.isArray(body.states) ? body.states : [];
	if (!states.length) return err("t1-schema", `${p}.states 不能为空`);
	const ids = new Set();
	for (const s of states) {
		if (!s || typeof s.id !== "string" || !s.id) return err("t1-schema", `${p}.states 存在无 id 状态`);
		if (ids.has(s.id)) err("t1-schema", `${p}.states 状态 id 重复: ${s.id}`);
		ids.add(s.id);
		if (Object.prototype.hasOwnProperty.call(s, "goal")) err("state-goal-dup", `${p} 禁止在 state 上写 goal 字段，统一使用 body.goalStateIds`);
	}
	if (Object.prototype.hasOwnProperty.call(body, "goal")) err("state-goal-dup", `${p} 禁止在 state.goal 写目标，统一使用 goalStateIds`);
	if (!ids.has(body.initialStateId)) err("t1-schema", `${p}.initialStateId 不在 states 中`);
	const goals = Array.isArray(body.goalStateIds) ? body.goalStateIds : [];
	if (!goals.length || goals.some((g) => !ids.has(g))) err("t1-schema", `${p}.goalStateIds 为空或含未知状态`);
	const terminal = new Set(Array.isArray(body.terminalStates) ? body.terminalStates : []);
	for (const t of terminal) if (!ids.has(t)) err("t1-schema", `terminalStates 含未知状态: ${t}`);

	const edges = [];
	const adj = new Map([...ids].map((id) => [id, []]));
	for (const a of Array.isArray(body.actions) ? body.actions : []) {
		const froms = a.from === "*" ? [...ids] : Array.isArray(a.from) ? a.from : [a.from];
		for (const f of froms) {
			if (!ids.has(f)) { err("t1-edge", `action ${a.id} from 未知状态 ${f}`); continue; }
			if (!ids.has(a.to)) { err("t1-edge", `action ${a.id} to 未知状态 ${a.to}`); continue; }
			adj.get(f).push(a.to);
			edges.push([f, a.to]);
		}
	}
	// 可达性遍历：从初始状态出发所有非隐藏状态均可达
	const seen = new Set([body.initialStateId]);
	const queue = [body.initialStateId];
	while (queue.length) {
		const cur = queue.shift();
		for (const nxt of adj.get(cur) || []) {
			if (!seen.has(nxt)) { seen.add(nxt); queue.push(nxt); }
		}
	}
	for (const id of ids) if (!seen.has(id)) err("t1-unreachable", `状态 ${id} 从初始状态不可达`);
	for (const g of goals) if (!seen.has(g)) err("t1-unreachable", `目标状态 ${g} 不可达`);
	// 死胡同检查：非目标且非显式声明稳定终态的状态必须有出边
	for (const s of states) {
		const out = (adj.get(s.id) || []).length;
		if (out === 0 && !goals.includes(s.id) && !terminal.has(s.id)) {
			err("t1-deadend", `状态 ${s.id} 非目标且非声明终态，却无恢复/继续操作（死胡同）`);
		}
	}
	// 边引用的 factRef 闭环
	for (const a of Array.isArray(body.actions) ? body.actions : []) {
		if (a.factRef && !ctx.factIds.has(a.factRef)) err("fact-dangling", `action ${a.id} factRef 不存在: ${a.factRef}`);
	}
}

function checkScreenBody(sc, ctx, err, warn) {
	const b = sc.body || {};
	const p = `screens.${sc.id}.body`;
	if (sc.template === "T1") checkT1Body(b, ctx, err);
	if (sc.template === "T2") {
		const controls = Array.isArray(b.controls) ? b.controls : [];
		if (!controls.length) err("t2-schema", `${p} T2 需要 controls 数组`);
		const ctrlIds = new Set(controls.map((c) => c.id));
		for (const c of controls) {
			if (!Array.isArray(c.options) || !c.options.length) err("t2-schema", `控件 ${c.id} options 为空`);
			if (c.optionsByParent) {
				if (!c.parentControlId || !ctrlIds.has(c.parentControlId)) err("t2-schema", `级联控件 ${c.id} parentControlId 非法`);
				const parent = controls.find((pc) => pc.id === c.parentControlId);
				const pOpts = parent?.options || [];
				const childSet = new Set();
				for (const k of Object.keys(c.optionsByParent)) {
					if (!pOpts.includes(k)) err("t2-cascade", `级联控件 ${c.id} 的 optionsByParent 键 ${k} 不在父控件 options 内`);
					for (const v of c.optionsByParent[k]) childSet.add(v);
				}
				// 级联选项不得包含与父选项组合后无效的笛卡尔积：子项全集须等于 c.options
				const declared = new Set(c.options || []);
				for (const v of childSet) if (!declared.has(v)) err("t2-cascade", `级联控件 ${c.id} 子选项 ${v} 未在 options 声明`);
				for (const v of declared) if (!childSet.has(v)) err("t2-cascade", `级联控件 ${c.id} 声明选项 ${v} 在任何父分支下均不可达`);
			}
		}
		for (const rule of Array.isArray(b.rules) ? b.rules : []) {
			if (rule.when) for (const k of Object.keys(rule.when)) {
				if (!ctrlIds.has(k)) err("t2-schema", `rule.when 引用了不存在的控件 ${k}`);
			}
			if (rule.factRef && !ctx.factIds.has(rule.factRef)) err("fact-dangling", `rule.factRef 不存在: ${rule.factRef}`);
		}
	}
	if (sc.template === "T3") {
		const groups = Array.isArray(b.groups) ? b.groups : [];
		const items = Array.isArray(b.items) ? b.items : [];
		if (!groups.length || !items.length) err("t3-schema", `${p} T3 需要非空 groups 与 items`);
		const gIds = new Set(groups.map((g) => g.id));
		for (const it of items) {
			if (!gIds.has(it.groupId)) err("t3-schema", `T3 item ${it.id} groupId 不在 groups 中`);
		}
	}
	if (sc.template === "T4") {
		const scs = Array.isArray(b.scenarios) ? b.scenarios : [];
		if (!scs.length) err("t4-schema", `${p} T4 需要非空 scenarios`);
		for (const s of scs) {
			const opts = Array.isArray(s.options) ? s.options : [];
			if (opts.length < 2 || !opts.some((o) => o.correct === true)) err("t4-schema", `T4 scenario ${s.id} 选项需 >=2 且至少一个正确分支`);
		}
	}
	if (sc.template === "T5") {
		if (typeof b.imageKey !== "string" || !b.imageKey) err("t5-schema", `${p} T5 需要 imageKey`);
		const pts = Array.isArray(b.points) ? b.points : [];
		if (!pts.length) err("t5-schema", `${p} T5 points 为空`);
		for (const pt of pts) {
			if (typeof pt.x !== "number" || typeof pt.y !== "number" || pt.x < 0 || pt.x > 100 || pt.y < 0 || pt.y > 100) {
				err("t5-coords", `热点 ${pt.id} 百分比坐标 x/y 须在 0-100 之间`);
			}
			if (pt.factRef && !ctx.factIds.has(pt.factRef)) err("fact-dangling", `热点 ${pt.id} factRef 不存在: ${pt.factRef}`);
		}
	}
	if (sc.template === "Q1") {
		const qs = Array.isArray(b.questions) ? b.questions : [];
		if (!qs.length) err("q1-schema", `${p} Q1 questions 为空`);
		for (const q of qs) {
			if (!Array.isArray(q.options) || q.options.length < 2 || !Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
				err("q1-schema", `Q1 题目 ${q.id} options/correctIndex 非法`);
			}
			if (q.factId && !ctx.factIds.has(q.factId)) err("fact-dangling", `Q1 题目 ${q.id} factId 不存在: ${q.factId}`);
			if (!q.factId) err("fact-dangling", `Q1 题目 ${q.id} 缺少 factId 关联事实`);
		}
	}
}

export function validateGuideData(input) {
	const errors = [];
	const warnings = [];
	const err = (code, msg) => errors.push(`[${code}] ${msg}`);
	const warn = (code, msg) => warnings.push(`[${code}] ${msg}`);

	const {
		units = [], sections = [], guideRoot = { href: "/dsharness-guide/" },
		plannedUrls = [], leaves = [],
		legacyRules = [], keep200Roots = [], crossWhitelist = [],
		sourcesLock = { baselines: {}, files: {} },
		statTokenNames = [], hardRule12Words = [], ssotMap = {},
		extraOnlineUrls = [], today = localToday(),
	} = input;

	const onlineNewUrls = new Set([
		guideRoot.href,
		...units.map((u) => u?.meta?.canonical).filter(Boolean),
		...sections.filter((s) => s.hubStatus === "online").map((s) => s.hubHref),
		...crossWhitelist,
		...extraOnlineUrls,
	]);
	const plannedNewUrls = new Set([
		guideRoot.href,
		...sections.map((s) => s.hubHref),
		...leaves.map((l) => l.href).filter(Boolean),
		...plannedUrls,
		...units.map((u) => u?.meta?.canonical).filter(Boolean),
		...crossWhitelist,
	]);

	const titles = new Map(), descs = new Map(), unitIds = new Set();
	for (const u of units) {
		const label = u?.meta?.unitId || "(未知 unitId)";
		// 1. Schema
		for (const k of ["meta", "facts", "quickFacts", "doc", "screens", "troubles", "quiz", "faq"]) {
			if (!u || u[k] === undefined || u[k] === null) err("schema", `${label} 缺少字段 ${k}`);
		}
		if (!u || !u.meta) continue;
		const m = u.meta;
		if (unitIds.has(m.unitId)) err("schema-dup", `unitId 重复: ${m.unitId}`);
		unitIds.add(m.unitId);
		if (m.unitId !== `${m.section}/${m.slug}`) err("unit-id", `unitId(${m.unitId}) 不等于 ${m.section}/${m.slug}`);
		if (!SECTION_KEYS.has(m.section)) err("section-key", `section 非法: ${m.section}`);
		if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+){0,3}$/.test(m.slug || "") || m.slug.split("-").some((seg) => /^\d+$/.test(seg))) {
			err("slug-format", `slug 须为 1-4 个语义词且不含数字序号/版本号: ${m.slug}`);
		}
		if (m.canonical !== `/dsharness-guide/${m.unitId}/`) err("canonical", `canonical 与 unitId 不一致: ${m.canonical}`);

		// 3. SEO
		const titleCjk = cjkCount(m.title);
		if (!titleCjk || titleCjk > 30) err("seo-title-len", `meta.title 汉字数 ${titleCjk} 超出 1-30 范围: ${m.title}`);
		if (!CORE_NOUNS.some((n) => String(m.title).includes(n))) err("seo-title-noun", `meta.title 缺少核心搜索名词: ${m.title}`);
		const descCjk = cjkCount(m.description);
		if (descCjk < 50 || descCjk > 120 || m.description.length < 50 || m.description.length > 125) {
			err("seo-desc-len", `meta.description 长度不合规（汉字数 ${descCjk}，总字符 ${m.description.length}，要求 50-120 汉字且总字符 <=125）`);
		}
		if (titles.has(m.title)) err("seo-dup", `meta.title 与其他页重复: ${m.title}`);
		if (descs.has(m.description)) err("seo-dup", `meta.description 与其他页重复`);
		titles.set(m.title, m.unitId);
		descs.set(m.description, m.unitId);

		// 2. facts 闭环
		const facts = Array.isArray(u.facts) ? u.facts : [];
		const factIds = new Set();
		for (const f of facts) {
			if (!f.id || typeof f.text !== "string" || f.text.length < 10) err("fact-schema", `${label} 存在缺 id 或过短 text 的事实`);
			if (factIds.has(f.id)) err("fact-dup", `事实 id 重复: ${f.id}`);
			factIds.add(f.id);
			if (!f.version) err("fact-version", `${f.id} version 为空`);
			if (!f.surface || !SURFACES.has(f.surface)) err("fact-surface", `${f.id} surface 非法: ${f.surface}`);
			if (!Array.isArray(f.os) || !f.os.length) err("fact-os", `${f.id} os 数组为空`);
			if (!f.evidenceType || !EVIDENCE_TYPES.has(f.evidenceType)) err("fact-evidence-type", `${f.id} evidenceType 非法: ${f.evidenceType}`);
			if (!f.sourceUrl || !/^https?:\/\//.test(f.sourceUrl)) err("fact-source", `${f.id} sourceUrl 非 http(s) 地址`);
			if (/\/(blob|tree)\/(master|main)\//.test(f.sourceUrl || "")) err("source-floating", `${f.id} 官方源码链接使用浮动 master/main: ${f.sourceUrl}`);
			const ghBlob = /github\.com\/[^/]+\/[^/]+\/blob\/([^/]+)\//.exec(f.sourceUrl || "");
			if (ghBlob && !/^[0-9a-f]{40}$/.test(ghBlob[1])) err("source-not-commit", `${f.id} GitHub blob 链接未钉 40 位 commit SHA: ${ghBlob[1]}`);
			if (!/^\d{4}-\d{2}-\d{2}$/.test(f.verifiedAt || "") || f.verifiedAt > today) err("fact-date", `${f.id} verifiedAt 非法或晚于今天(${today}): ${f.verifiedAt}`);
			if ((f.evidenceType === "local-run" || f.evidenceType === "screenshot") && !f.evidencePath && !f.imageKey) {
				err("evidence-path", `${f.id} 为 ${f.evidenceType} 但未附 evidencePath 或 imageKey`);
			}
			// 事实证据层：historical 必须带说明；未标 historical 的官方文档/源码事实必须钉到来源锁定的最新基线
			if (f.historical && (!f.historicalNote || String(f.historicalNote).trim().length < 6)) {
				err("fact-historical-note", `${f.id} 标记 historical 但缺少 historicalNote 说明`);
			}
			if ((f.evidenceType === "official-doc" || f.evidenceType === "official-source") && /github\.com\/deepseek-ai\/deepseek-harness\/blob\//.test(f.sourceUrl || "")) {
				if (!f.historical) {
					const locked = f.sourcePath ? sourcesLock.files?.[f.sourcePath] : null;
					if (!locked) {
						err("fact-unlocked", `${f.id} 官方事实未在 sources.lock.json 锁定来源: ${f.sourcePath || "(缺 sourcePath)"}`);
					} else {
						const base = sourcesLock.baselines?.[locked.baseline] || {};
						const commit = (String(f.sourceUrl || "").match(/\/blob\/([0-9a-f]{40})\//) || [])[1];
						const wantVersion = String(base.tag || "").replace(/^dsh-v/, "");
						if (!commit || commit !== base.commit) {
							err("fact-stale-commit", `${f.id} sourceUrl 未钉到来源锁定基线 ${locked.baseline} 的提交 ${String(base.commit || "").slice(0, 7)}`);
						}
						if (f.blobSha !== locked.blobSha) {
							err("fact-stale-blob", `${f.id} blobSha 与来源锁定文件不一致（${String(f.blobSha || "无").slice(0, 7)} != ${String(locked.blobSha || "").slice(0, 7)}）`);
						}
						if (wantVersion && f.version !== wantVersion) {
							err("fact-stale-version", `${f.id} version 应为 ${wantVersion}，当前为 ${f.version}`);
						}
					}
				}
			}
			if (f.ref) {
				const val = resolveRefPath(f.ref, ssotMap);
				if (val === undefined || val === null || val === "") err("fact-ref", `${f.id} 的 ref 无法解析到非空值: ${f.ref}`);
			}
		}

		// 4-5. 文本级检查（去 AI 味 + 硬规定 12 + 统计令牌）
		let totalDash = 0, totalCjk = 0, notButCount = 0;
		walkStrings(u, (s, p, keyName) => {
			const prose = stripInlineCode(s);
			for (const w of hardRule12Words) if (prose.includes(w)) err("rule-12", `${label} ${p} 命中硬规定 12 禁词「${w}」`);
			for (const w of AI_BANNED) if (prose.includes(w)) err("ai-phrase", `${label} ${p} 命中去 AI 味禁词「${w}」`);
			if (/^(\*\*.*\*\*|<strong>.*<\/strong>)$/.test(s.trim())) err("ai-bold-lead", `${label} ${p} 整句加粗包裹`);
			notButCount += (prose.match(/不是.{1,40}?而是/g) || []).length;
			if (!keyName.match(/^(commands|command)$/)) {
				if (prose.includes("！") || prose.includes("!")) err("ai-exclaim", `${label} ${p} 正文出现感叹号`);
			}
			totalDash += (prose.match(/——/g) || []).length;
			totalCjk += cjkCount(prose);

			// 内链规则（正文、FAQ、表格链接）
			const urlsFound = [];
			if (/^https?:\/\//.test(s)) urlsFound.push(s);
			for (const mm of s.matchAll(/(?:href=|]\()["']?(\/[^\s)"']+)/g)) urlsFound.push(mm[1]);
			if (keyName.match(/^(relatedUrl|troubleHref|href|canonical)$/)) urlsFound.push(s);
			for (const uLink of urlsFound) {
				if (uLink.includes("/zh-CN/")) err("link-zhcn", `${label} 内链含 /zh-CN/: ${uLink}`);
				const pure = uLink.split("#")[0].split("?")[0];
				if (pure.startsWith("/dsharness-guide/")) {
					const norm = pure.endsWith("/") ? pure : pure + "/";
					if (p.endsWith(".hubHref")) continue;
					if (keyName === "hubRowHref" || keyName === "hubRow") {
						if (!plannedNewUrls.has(norm)) err("link-unknown-guide", `hub 表链接不在规划新 URL 集合: ${uLink}`);
					} else if (norm !== m.canonical && !onlineNewUrls.has(norm)) {
						err("link-offline-guide", `${label} 正文/元数据内链指向未上线新指南 URL（或旧 URL 中转）: ${uLink}`);
					}
				}
			}
		});
		if (notButCount > 1) err("ai-not-but", `${label}「不是…而是」句式出现 ${notButCount} 次（上限 1）`);
		if (totalDash > Math.max(1, (totalCjk / 1000) * 4)) err("ai-dash", `${label} 破折号密度超标（${totalDash} 次 / ${totalCjk} 汉字）`);

		// 数字硬抄检查（正文/速查卡/事实文本，不含历史标记）
		for (const f of facts) {
			if (f.historical) continue;
			for (const sent of f.text.split(/[。；\n]/)) {
				if (/\d{1,3},\d{3}\s*条|\d+\s*分类/.test(sent) && !sent.includes("{{stat:")) err("stat-hardcode", `${f.id} 手抄条数/分类数: ${sent}`);
			}
		}
		walkStrings({ quickFacts: u.quickFacts, doc: u.doc, screens: u.screens.map((s) => ({ title: s.title, summary: s.summary, bullets: s.bullets })), faq: u.faq, quiz: u.quiz, troubles: u.troubles }, (s, p) => {
			for (const sent of s.split(/[。；\n]/)) {
				if (/\d{1,3},\d{3}\s*条|\d+\s*分类/.test(sent) && !sent.includes("{{stat:")) err("stat-hardcode", `${label} ${p} 手抄条数/分类数: ${sent}`);
			}
			for (const tok of s.matchAll(/\{\{stat:([a-zA-Z0-9]+)\}\}/g)) {
				if (!statTokenNames.includes(tok[1])) err("stat-token-unknown", `${label} ${p} 使用未知统计令牌 {{stat:${tok[1]}}}`);
			}
			if (/\{\{(?!stat:)[^}]*\}\}|\{\{stat:[^}]*$/.test(s)) err("stat-token-malformed", `${label} ${p} 含非法模板令牌: ${s.slice(0, 60)}`);
		});

		// 废止字段名检查（整棵数据树）
		walkKeys(u, (k, p) => {
			if (LEGACY_FIELD_KEYS.has(k)) err("legacy-field", `${label} 使用废止字段名 ${p}`);
		});

		// doc 与 screens 的 factRefs 闭环
		const docIds = new Set((u.doc || []).map((d) => d.id));
		for (const d of u.doc || []) {
			for (const fr of d.factRefs || []) if (!factIds.has(fr)) err("fact-dangling", `${label} doc#${d.id} 引用不存在事实 ${fr}`);
			if (!Array.isArray(d.steps) || !d.steps.length) err("doc-steps", `${label} doc#${d.id} steps 为空`);
			if (!d.appliesLine || !d.conclusionZh) err("doc-skeleton", `${label} doc#${d.id} 缺少结论句或适用条件`);
			if (Array.isArray(d.boundaries) && d.boundaries.length > 3) warn("bullet-count", `doc#${d.id} boundaries 超 3 条`);
			for (const b of d.boundaries || []) if (cjkCount(b) > 45) warn("bullet-len", `doc#${d.id} 边界条超 45 汉字`);
			for (const im of d.images || []) if (!im.imageKey || !im.alt) err("doc-image", `doc#${d.id} images 缺 imageKey 或 alt`);
		}
		for (const arrName of ["quiz", "faq", "troubles"]) {
			for (const item of u[arrName] || []) {
				for (const fr of item.factRefs || []) if (!factIds.has(fr)) err("fact-dangling", `${label} ${arrName} 引用不存在事实 ${fr}`);
			}
		}
		if (Array.isArray(u.quiz) && (u.quiz.length < 3 || u.quiz.length > 5)) err("quiz-count", `${label} quiz 自测题应为 3-5 题，当前 ${u.quiz.length}`);

		if (!Array.isArray(u.screens) || !u.screens.length) err("screens-empty", `${label} screens 为空`);
		const screenIds = new Set();
		const ctx = { factIds, pathPrefix: "" };
		for (const sc of u.screens || []) {
			if (screenIds.has(sc.id)) err("screen-dup", `屏 id 重复: ${sc.id}`);
			screenIds.add(sc.id);
			ctx.pathPrefix = `screens.${sc.id}`;
			if (!ACTS.has(sc.act)) err("screen-act", `屏 ${sc.id} act 非法: ${sc.act}`);
			if (!TEMPLATES.has(sc.template)) err("screen-template", `屏 ${sc.id} template 非法: ${sc.template}`);
			const tCjk = cjkCount(sc.title), sCjk = cjkCount(sc.summary);
			if (tCjk > 26) err("screen-title-budget", `屏 ${sc.id} 标题 ${tCjk} 汉字超 26 预算`);
			if (sCjk > 90) err("screen-summary-budget", `屏 ${sc.id} summary ${sCjk} 汉字超 90 预算`);
			const bl = Array.isArray(sc.bullets) ? sc.bullets : [];
			if (bl.length > 3) warn("bullet-count", `屏 ${sc.id} bullets 超过 3 条`);
			for (const b of bl) if (cjkCount(b) > 45) warn("bullet-len", `屏 ${sc.id} bullet 超 45 汉字`);
			for (const fr of sc.factRefs || []) if (!factIds.has(fr)) err("fact-dangling", `屏 ${sc.id} 引用不存在事实 ${fr}`);
			if (!sc.docAnchor || (sc.docAnchor !== "self-test" && !docIds.has(sc.docAnchor))) {
				err("doc-anchor", `屏 ${sc.id} docAnchor「${sc.docAnchor}」在 doc 小节中不存在（且非 self-test）`);
			}
			checkScreenBody(sc, ctx, err, warn);
		}
		if (m.level === "A" && (u.screens || []).length < 10) err("level-a-screens", `A 级课 ${label} 屏数不足 10`);
	}

	// 6. URL / 301 / 410 / sitemap 规则
	const s301 = new Set(legacyRules.filter((r) => r.status === 301).map((r) => r.path));
	const s410 = new Set(legacyRules.filter((r) => r.status === 410).map((r) => r.path));
	const plannedAll = new Set([...plannedNewUrls, ...keep200Roots]);
	for (const r of legacyRules) {
		if (r.status !== 301) {
			if (r.target !== null) err("redirect-target", `410 规则不应有 target: ${r.path}`);
			continue;
		}
		if (!r.target || !r.target.startsWith("/")) err("redirect-target", `301 规则缺站内目标: ${r.path}`);
		if (r.target && r.target.includes("#")) err("redirect-hash", `301 target 不应带 #hash: ${r.target}`);
		if (s301.has(r.target) || s410.has(r.target)) err("redirect-chain", `301 目标落在 301/410 源上（链式跳转）: ${r.path} -> ${r.target}`);
		if (r.target && !plannedAll.has(r.target)) err("redirect-unknown-target", `301 目标不在规划新 URL 或白名单集合: ${r.target}`);
		if (r.active && r.target && !onlineNewUrls.has(r.target)) {
			err("redirect-inactive-target", `active 301 的目标页尚未上线/未在验收批次内: ${r.path} -> ${r.target}`);
		}
	}
	// sitemap 集合模拟：仅已上线新 URL；旧文档站未推送，全部旧地址 410 下线，绝不可入 sitemap
	const sitemapGuideUrls = new Set([...units.map((u) => u.meta?.canonical).filter(Boolean), ...extraOnlineUrls]);
	for (const r of legacyRules) {
		if (sitemapGuideUrls.has(r.path)) err("sitemap-offline-legacy", `已下线旧地址出现在 sitemap: ${r.path}`);
	}
	for (const s of s410) if (sitemapGuideUrls.has(s)) err("sitemap-410", `410 源出现在 sitemap: ${s}`);
	for (const s of s301) {
		const rule = legacyRules.find((r) => r.path === s);
		if (rule.active && sitemapGuideUrls.has(s)) err("sitemap-301", `已激活 301 源仍在 sitemap: ${s}`);
	}

	// 7. hub 防薄页
	for (const sec of sections) {
		const rows = Array.isArray(sec.hubRows) ? sec.hubRows : [];
		if (sec.hubStatus === "online" && rows.length < 20) err("hub-thin", `已上线导学页 ${sec.key} 速查表行数 ${rows.length} < 20`);
		if (sec.hubStatus !== "online" && rows.length < 20) err("hub-not-ready", `规划导学页 ${sec.key} 预置速查表行数 ${rows.length} 未达到 20 行门槛`);
		for (const row of rows) {
			if (row.href && row.href.startsWith("/dsharness-guide/")) {
				const norm = row.href.endsWith("/") ? row.href : row.href + "/";
				if (!plannedAll.has(norm)) err("link-unknown-guide", `hub ${sec.key} 行链接不在规划新 URL 内: ${row.href}`);
			}
			if (typeof row.value === "string") {
				for (const tok of row.value.matchAll(/\{\{stat:([a-zA-Z0-9]+)\}\}/g)) {
					if (!statTokenNames.includes(tok[1])) err("stat-token-unknown", `hub ${sec.key} 行使用未知统计令牌: ${tok[1]}`);
				}
			}
		}
	}

	return { errors, warnings };
}

export async function loadDefaultContext(root) {
	const guideDir = path.join(root, "src/data/guide");
	const sourcesLock = JSON.parse(fs.readFileSync(path.join(guideDir, "sources.lock.json"), "utf8"));
	const ia = await import(pathToFileURL(path.join(guideDir, "guide-ia.ts")).href);
	const lr = await import(pathToFileURL(path.join(guideDir, "legacy-redirects.ts")).href);
	const od = await import(pathToFileURL(path.join(guideDir, "../official-desktop.ts")).href);
	const dv = await import(pathToFileURL(path.join(guideDir, "../dsh-version.ts")).href);

	const unitDir = path.join(guideDir, "units");
	const units = [];
	if (fs.existsSync(unitDir)) {
		for (const f of fs.readdirSync(unitDir).filter((f) => f.endsWith(".ts")).sort()) {
			const mod = await import(pathToFileURL(path.join(unitDir, f)).href);
			const unit = mod.UNIT || mod.default || Object.values(mod).find((v) => v && typeof v === "object" && v.meta);
			if (unit) units.push(unit);
		}
	}
	return {
		units,
		sections: ia.GUIDE_SECTIONS,
		guideRoot: ia.GUIDE_ROOT,
		leaves: ia.GUIDE_LEAVES,
		plannedUrls: ia.ALL_PLANNED_GUIDE_URLS,
		legacyRules: lr.LEGACY_GUIDE_REDIRECTS,
		keep200Roots: lr.LEGACY_GUIDE_KEEP_200_ROOTS,
		crossWhitelist: lr.LEGACY_CROSS_ORIGIN_WHITELIST,
		sourcesLock,
		statTokenNames: loadStatTokenNames(root),
		hardRule12Words: loadHardRule12Words(root),
		ssotMap: { OFFICIAL_DESKTOP: od.OFFICIAL_DESKTOP, LATEST_DSH_VERSION: dv.LATEST_DSH_VERSION },
	};
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
	const args = process.argv.slice(2);
	const root = process.cwd();
	const ctx = await loadDefaultContext(root);
	const packIdx = args.indexOf("--pack");
	if (packIdx !== -1 && args[packIdx + 1]) {
		const packPath = path.resolve(args[packIdx + 1]);
		const pack = JSON.parse(fs.readFileSync(packPath, "utf8"));
		const found = ctx.units.findIndex((u) => u.meta.unitId === pack.meta?.unitId);
		if (found >= 0) ctx.units[found] = pack;
		else ctx.units.push(pack);
	}
	const res = validateGuideData(ctx);
	for (const w of res.warnings) console.warn("WARN:", w);
	if (res.errors.length) {
		for (const e of res.errors) console.error("ERROR:", e);
		console.error(`\nvalidate:guide 失败：${res.errors.length} 个错误，${res.warnings.length} 个警告（共校验 ${ctx.units.length} 个单元）`);
		process.exit(1);
	}
	console.log(`✓ validate:guide 通过：0 错误 / ${res.warnings.length} 警告（校验 ${ctx.units.length} 个单元、${ctx.legacyRules.length} 条旧 URL 映射、${ctx.sections.length} 个导学页）`);
}
