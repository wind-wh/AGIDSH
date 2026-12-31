/** V1.61.0 元描述 SSOT：中文 SERP 宽度预算与逐页内容补写。
 *
 *  尺子换算：「150–160 字符」是拉丁字母口径；中文一个汉字在搜索结果中约占 2 个半角字符宽度，
 *  等价目标为 SERP 半角宽 150–160 ≈ 视觉宽度 vw 75–80（CJK=1、ASCII=0.55）≈ 75–95 汉字，
 *  码点 ≤105，前 55–60 字放核心事实（兼顾百度字数截断与 Google 像素截断）。
 *  所有文案只做信息整理：0 人群标签、0 选型指令、0 AI 元话语壳标签、0 装饰 Unicode 符号。
 */
import { TROUBLES } from "./troubleshooting.ts";

export const MAX_DESC_CHARS = 105;
export const SERP_WIDTH_MIN = 150;
export const SERP_WIDTH_MAX = 160;

export const descVw = (s: string): number =>
	[...String(s || "")].reduce(
		(a, c) => a + (/[　-鿿＀-￯]/.test(c) ? 1 : /[\s._/-]/.test(c) ? 0.4 : 0.55),
		0,
	);
export const serpWidth = (s: string): number => Number((descVw(s) * 2).toFixed(1));

/** 核心静态页逐页内容补写（key = pathname）。 */
export const CORE_DESCRIPTIONS: Record<string, string> = {
	"/": "AGIDSH 整理 DeepSeek Harness 中文指南、36 节互动课件、全库插件目录与 TRACE-DSH 五维 20 项实测记录，附 L0 静态体检、L0+ 沙箱动态观测、排错手册与版本动态。",
	"/plugins/": "精选 DeepSeek Harness 插件按 7 个场景专区整理，附 L0 静态体检与真机评测记录；全库条目按 21 个二级类目浏览或搜索，列出包名、GitHub 仓库、L0 体检结论与导读入口。",
	"/play/": "AGIDSH 玩法专栏「原来还能这么玩」双周拆解一个 DeepSeek Harness 场景，按选哪条路、怎么开玩、边界在哪展开，第 01 期群聊远程派活链路与四条安全底线，并收拢远程使用专题。",
	"/play/01-chat-group-remote/": "把 DeepSeek Harness 接进 QQ 或飞书，手机当遥控器：通勤路上派活、到工位收结果。按官方内置与四个站内插件整理五步链路与四条安全底线，并明确标注未做端到端实测的边界。",
	"/evaluation/": "TRACE-DSH v1.0 评测体系：五维 20 项、硬门槛先于分数并封顶，配合 L0 静态初筛与 L0+ 动态观测，收录已发布评测报告与现场证据，并列出复评与漂移状态、实测分项与装前事实清单。",
	"/trace/": "TRACE-DSH 五维 20 项：可信任度、可靠性、适用性、规范性、有效性各含 4 个子项；附插件安全边界与实测现场两个专栏入口，另设 L0 只读静态初筛工具，不执行 npm 安装与五维打分。",
	"/releases/": "DeepSeek Harness 版本动态按官方条目整理，拆成新增、优化、修复与其他变更，附每个版本的事实要点、发布日期与 GitHub 原文链接，并归并 DSH 0.4 及桌面客户端专题。",
	"/upgrade-guide/": "DeepSeek Harness 升级迁移指南按版本索引官方文档：汇总 31 个版本共 353 条变更说明、49 条持久化格式变更与 26 个版本的持久化回溯，逐条附官方原文链接，便于核对升级前后变化。",
	"/start/": "官方桌面客户端（Windows x64 与 macOS Apple 芯片，内置运行时免装 Node.js）安装说明，以及 Windows、macOS、WSL 三轨命令行 Web UI 的启动与模型配置步骤。",
	"/inspect/": "AGIDSH 自动巡检每天在隔离沙箱从 npm 安装最新版 DeepSeek Harness，清空重装、跑 CLI 检查并带 token 启动 Web 验证首屏，记录结果、版本、失败日志与自动建单状态。",
	"/l0/": "全站 DeepSeek Harness 插件的 L0 只读静态安全体检：基于仓库元数据、文件树与源码抽样，按全量基线与每日新增补检分为通过、注意、风险、未检四态，展示命中证据。",
	"/l0plus/": "L0+ 动态观测在隔离沙箱安装插件 npm 包并探测 CLI 入口与 DSH 挂载，输出装得上且起得来、装得上起不来、装不上与未观测四种状态，只对编辑选定插件按需观测，并记录测试环境。",
	"/blog/": "DeepSeek Harness 的版本与升级、实测与证据、排错现场、玩法实验与资料编年五个栏目，收录官方 Release 梳理、安全初筛、TRACE-DSH L1 实跑记实与桌面端版本升级笔记。",
	"/dsh-plugin-index/": "可导入 DeepSeek Harness 客户端「发现」页的 AGIDSH 市场索引地址与添加步骤，以及网页目录 index.json、格式字段与排行接口的结构说明，附 0.4.0-rc.2 实机核对记录。",
	"/troubleshooting/": `DeepSeek Harness 排错手册：${TROUBLES.length} 条终端与 Web 报错处理，按错误指纹与三步处理组织，另附官方桌面端关窗后台运行、卸载数据保留、凭据重置与更新专题。`,
	"/plugins/scene/opc-one-person/": "一人公司专区按找选题、做内容、找客户、交付、记账与合规五段整理 DeepSeek Harness 在库插件，每条列出包名、用途、已知代价与二级类目，并附 L0 结论与评测入口。",
	"/about/": "AGI DSH · 探索者是 DeepSeek Harness 中文指南与玩法站，整理官方桌面端与命令行上手指南、36 节互动课件、排错手册、插件精选、L0 体检与 TRACE-DSH 评测。",
	"/dsharness-guide/": "DeepSeek Harness 大讲堂按安装配置、日常使用、插件索引、开发、架构与速查六条路径整理，含 6 张导学速查表与 36 节互动主题课，内容对齐官方文档 0.4.1-alpha.1 并附课件入口。",
};

/** 指南 Hub / 单元页补写（key = 单元 key 或 Hub section）。 */
export const GUIDE_DESCRIPTION_OVERRIDES: Record<string, string> = {
	develop: "插件开发导学：按目录入口、配置 Schema、工具注册、服务与事件、Cordis 基础、打包安装与测试命令整理官方开发文档与实跑结论，并收录第一个插件教程与测试速查。",
	reference: "速查与术语导学：提供 40 条核心术语全表、命令行与配置字段速查、官方定位与边界，以及 DSH、Claude Code 与 Codex 三方机制的事实对照，并标注官方文档固定 commit 来源。",
	"use/computer-use": "依据官方自动电脑操作与相关服务文档，说明默认开关、系统权限授予、按会话应用授权、三项偏好设置、支持平台限制与外部客户端接入参数边界，并附实机核对版本与来源。",
	"use/github-review": "依据官方评审回调文档与固定版本源码，说明签名密钥生成、实验插件安装、隔离监听端点、拉取请求状态匹配规则、只读评审会话预设与响应语义边界，并列出核对版本与来源。",
};

/** 文章详情页按 slug 覆盖（源码层，零 DB 写入）。 */
export const BLOG_DESCRIPTION_OVERRIDES: Record<string, string> = {
	"liang-wenfeng-quotes": "两次深度专访与一场四小时投资人闭门会，按七个主题整理梁文锋的原话，逐句标注 A/B/C 三级可信度，另列三句被误传的名言与最常被引用的十句，并附出处。",
	"trace-dsh-field-notes-score-and-tasks": "拆解 32 份已发布 TRACE-DSH 报告的任务条数分布、178 条测试记录与 39 条人工介入标记，说明 T 任务与五维 20 项的计分关系，附视觉后端缺失、路径硬编码与版本错位等失分现场。",
	"remote-web-and-cua-boundaries": "按官方发布说明梳理 0.2.3-alpha.1 至 0.4.0-rc.1 的远程登录、设备配对与 Computer Use 变更，对照第 01 期玩法实跑状态与设计边界，并附 Release 原文与核对日期。",
	"plugin-uninstall-residue-evidence": "对照 0004、0007、0029、0030 四份 TRACE-DSH 报告与两组对照样本，逐项列出卸载命令成功后的目录残留、配置文件、凭据记录与自动回退证据，并标注实测口径版本与引用边界。",
	"dsh-0-4-rc1-desktop-upgrade-notes": "梳理 0.4 四个预发布版本共 70 条更新条目，逐项记录桌面端更新重启、凭据修复与终端命令变化，并列出插件开发需要对照的 Cordis 与 Agent 接口调整，附各版本 GitHub 原文链接。",
};

/** 未闭合括号残段裁切：避免 105 码点封顶把 (v 或（github_search / gith 截成半截 */
function trimDanglingParen(text: string): string {
	let open = -1, depth = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (c === "（" || c === "(") { if (depth === 0) open = i; depth++; }
		else if (c === "）" || c === ")") { depth = Math.max(0, depth - 1); if (depth === 0) open = -1; }
	}
	if (open < 0) return text;
	const comma = text.lastIndexOf("，", open);
	return (comma > 20 ? text.slice(0, comma) : text.slice(0, open)).replace(/[，、\s]+$/, "");
}

/** 语义收句：优先在句号/逗号边界截断，绝不切半包名或括号。 */
function trimSentence(raw: string, max = 76): string {
	const clean = String(raw || "").replace(/[→←↗↘✓✔★☆]/g, " ").replace(/\s+/g, " ").trim();
	if ([...clean].length <= max) return trimDanglingParen(clean);
	const cs = [...clean].slice(0, max);
	let cut = -1;
	for (let i = cs.length - 1; i >= 24; i--) {
		if ("。；，,、".includes(cs[i])) {
			cut = i + (cs[i] === "。" || cs[i] === "；" ? 1 : 0);
			break;
		}
	}
	return trimDanglingParen((cut > 0 ? cs.slice(0, cut) : cs).join("").replace(/[，、；,;\s]+$/, ""));
}

/** 105 码点封顶：在语义标点收尾，不硬切单词或括号。 */
function clampSeoDesc(s0: string, max = MAX_DESC_CHARS): string {
	if ([...s0].length <= max) return trimDanglingParen(s0);
	const cs = [...s0].slice(0, max - 1);
	let cut = -1;
	for (let i = cs.length - 1; i >= 40; i--) {
		if ("。；，,、".includes(cs[i])) {
			cut = i + (cs[i] === "，" || cs[i] === "," ? 0 : 1);
			break;
		}
	}
	const out = trimDanglingParen((cut > 0 ? cs.slice(0, cut) : cs).join("").replace(/[，、；,;\s]+$/, ""));
	return out.endsWith("。") || out.endsWith("；") ? out : `${out}。`;
}

/** 以核心事实起句，按真实事实片段补足到 SERP 半角宽 ≈150（vw 75），≤105 码点。 */
export function composeSeoDesc(core: string, extras: readonly string[], targetVw = 78): string {
	let out = trimSentence(core, 76);
	for (const e of extras) {
		const piece = String(e || "").trim();
		if (!piece || out.includes(piece)) continue;
		if (descVw(out) >= targetVw) break;
		if ([...out].length + [...piece].length + 2 > MAX_DESC_CHARS) break;
		const lastDot = out.lastIndexOf("。");
		const head = lastDot >= 0 ? out.slice(0, lastDot) : out;
		out = `${head.replace(/[，、；]+$/, "")}，${piece}。`;
	}
	return clampSeoDesc(out);
}

/** L1 评测报告页描述：去固定 58 字硬截，补评测编号、日期、适用版本与五维口径。 */
export function buildEvalDescription(report: any, en = false): string {
	const core = en
		? `Independent TRACE-DSH evaluation of ${report?.pluginName || ""}: ${report?.userSummary || ""}`
		: `TRACE-DSH 对 ${report?.pluginName || ""} 的独立评测：${report?.userSummary || ""}`;
	const extras = en
		? [
			`report ${report?.evalCode || ""}`,
			`evaluated ${report?.evaluatedAt || ""} on dsh ${report?.dshVersion || ""}`,
			"five dimensions with 20 verifiable items and hard-gate caps",
		]
		: [
			`编号 ${report?.evalCode || ""}`,
			`验证于 ${report?.evaluatedAt || ""}，适用 dsh ${report?.dshVersion || ""}`,
			"五维 20 项评测与现场证据",
			report?.score != null ? `综合分 ${report.score}` : "",
		];
	return composeSeoDesc(core, extras);
}

/** 评测过程记实页描述：去固定 98 字硬截，补评测编号、插件名与过程证据事实。 */
export function buildArtifactDescription(report: any, chronicle?: any, primary?: any, count = 0): string {
	const core = chronicle?.summary
		? String(chronicle.summary)
		: `${report?.pluginName || ""} 在 TRACE-DSH L1 评测任务 ${primary?.taskId || ""} 中实测生成的产物：${primary?.summary || ""}`;
	const extras = [
		`对应评测 ${report?.evalCode || ""}`,
		`被测插件 ${report?.pluginName || ""}`,
		count > 0 ? `收录 ${count} 项过程产物与验收截图` : "",
		"完整记录供应链审查、安装、主任务、卸载还原与评分时间线",
	];
	return composeSeoDesc(core, extras);
}

/** 二级类目落地页描述：补真实 SQL 统计与 L0 四态分布。 */
export function buildCategoryDescription(catZh: string, facts: any, isOther = false): string {
	const core = isOther
		? "其他类 DSH 插件归档目录按星标列出尚未归入二级类目的在库插件，附包名、仓库与 L0 静态体检结论"
		: `${catZh}类 DSH 插件目录按星标列出该分类下的在库插件，附 npm 包名、GitHub 仓库、L0 静态体检结论与导读详情入口`;
	const l0 = facts?.l0 || {};
	const fmt = (n: any) => Number(n || 0).toLocaleString("en-US");
	const stats = l0.pass != null
		? `在库 ${fmt(facts.count)} 条，L0 通过 ${fmt(l0.pass)}、注意 ${fmt(l0.warn)}、风险 ${fmt(l0.risk)}、未检 ${fmt(l0.unchecked)}`
		: `在库 ${fmt(facts.count)} 条`;
	return composeSeoDesc(core, [
		stats,
		facts?.l1Reports > 0 ? `附 ${fmt(facts.l1Reports)} 条 L1 真机评测记录` : "",
		"分类为标签命中，各项数字可重叠不相加",
	]);
}
