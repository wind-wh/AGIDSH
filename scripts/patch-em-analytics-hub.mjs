#!/usr/bin/env node
// em-analytics-hub 0.3.0 与 EmDash 1.8.0 的契约差异修补 + 插件后台界面汉化（幂等；postinstall 与发布 runner 都会调用）：
// 1) dist/sandbox-entry.js 以 definePlugin({...}) 导出且不带 id。EmDash 1.8.0 的 definePlugin 强制要求 id，
//    且沙盒格式入口应默认导出裸对象 { hooks, routes }；否则插件一 import 就抛错，后台 runtime 初始化失败。
// 2) routes.track 的 handler 直接调 routeCtx.request.headers.get(...)，而 1.8.0 进程内标准插件路由给的是纯对象请求头；
//    这里在调用前把纯对象包成 WHATWG Headers。
// 3) routes["beacon.js"] 返回 new Response(...)：1.8.0 标准路由只走 JSON 信封（raw 响应需 pluginResponse() 且禁 JS MIME）。
//    本站页面由 page:fragments 内联注入信标，不依赖该端点，保持原样。
// 4) 插件后台（Analytics / Goals / Funnels 页面、Site Overview 小组件、侧栏与小组件标题）是英文硬编码字符串，
//    这里按精确字面量替换成简体中文；只改显示文案，不动 action_id / 字段键 / 枚举值 / 目标路径。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const distRoot = join(process.cwd(), "node_modules", "em-analytics-hub", "dist");
const file = join(distRoot, "sandbox-entry.js");
if (!existsSync(file)) {
	console.log("[patch-em-analytics-hub] package not installed; skip");
	process.exit(0);
}

// ---------------------------------------------------------------------------
// A. 结构契约修补（sandbox-entry.js）
// ---------------------------------------------------------------------------
const orig = readFileSync(file, "utf8");
let s = orig;
const done = [];

if (s.includes("export default definePlugin({")) {
	s = s.replace("export default definePlugin({", "export default {");
	const closing = "    },\n});\n// ── Error reporting helper";
	if (!s.includes(closing)) {
		console.error("[patch-em-analytics-hub] closing marker not found; abort");
		process.exit(1);
	}
	s = s.replace(closing, "    },\n};\n// ── Error reporting helper");
	done.push("export-bare-object");
}

if (!s.includes("typeof h.get !== \"function\"")) {
	const oldTrack = [
		"        track: {",
		"            public: true,",
		"            handler: handleTrack,",
		"        },",
	].join("\n");
	if (!s.includes(oldTrack)) {
		console.error("[patch-em-analytics-hub] track route block not found; abort");
		process.exit(1);
	}
	const newTrack = [
		"        track: {",
		"            public: true,",
		"            handler: (rc, ctx) => {",
		"                const req = rc && rc.request;",
		"                const h = req && req.headers;",
		"                if (req && h && typeof h.get !== \"function\") {",
		"                    rc = { ...rc, request: { ...req, headers: new Headers(h) } };",
		"                }",
		"                return handleTrack(rc, ctx);",
		"            },",
		"        },",
	].join("\n");
	s = s.replace(oldTrack, newTrack);
	done.push("track-headers");
}

if (s !== orig) writeFileSync(file, s);

// ---------------------------------------------------------------------------
// B. 后台界面汉化（精确双引号字面量 + 模板字符串）
//    注意：只替换显示文案，键名/枚举/action_id/URL 路径不在词表内。
// ---------------------------------------------------------------------------
const UI_TRANSLATIONS = {
	// 侧栏页面标签 / 小组件标题 / 设置项（index.js）
	"Analytics": "流量统计",
	"Goals": "转化目标",
	"Funnels": "转化漏斗",
	"Site Overview": "站点概览",
	"Excluded Paths": "排除路径",
	"Comma-separated path prefixes to exclude from tracking (e.g. /_emdash/,/admin/)": "不统计的路径前缀，多个用逗号分隔（例如 /_emdash/,/admin/）",
	"Excluded IPs": "排除 IP",
	"Comma-separated IP addresses to filter out (e.g. your own IP for self-traffic filtering)": "要过滤掉的 IP，多个用逗号分隔（例如填自己的 IP 以排除自访问）",
	"Data Retention (days)": "数据保留天数",
	"How long to keep raw event data. Default: 365 days.": "原始事件保留时长，默认 365 天。",

	// 时间范围选择 / 表单（components.js）
	"Period": "时间范围",
	"Apply": "应用",

	// 仪表盘（dashboard.js）
	"Last 7 days": "最近 7 天",
	"Last 14 days": "最近 14 天",
	"Last 30 days": "最近 30 天",
	"Last 90 days": "最近 90 天",
	"Last 365 days": "最近 365 天",
	"Overview": "概览",
	"Traffic, engagement, funnels, and campaign insights are available below.": "下方汇总流量、互动、转化漏斗与推广活动数据。",
	"Views are total pageviews. Visitors are unique people in the selected range. Read Rate shows how many views reached the read threshold.": "浏览量=总浏览次数；访客数=所选时段内的去重人数；阅读率=达到阅读阈值的浏览占比。",
	"Views": "浏览量",
	"Visitors": "访客数",
	"Read Rate": "阅读率",
	"Avg Time": "平均停留",
	"Engagement": "互动率",
	"Recirculation": "站内跳转率",
	"Scroll Completion": "滚动完成率",
	"Period Comparison": "时段对比",
	"Compare the current range with the immediately previous period.": "当前时段与上一个等长时段对比。",
	"Metric": "指标",
	"Current": "本期",
	"Previous": "上期",
	"Change": "变化",
	"Traffic": "流量",
	"Views and unique visitors over time.": "浏览量与去重访客数随时段的变化。",
	"Use this to spot growth, spikes, or quiet periods before drilling into sources or content.": "先看增长、峰值与低谷，再下钻到来源或内容。",
	"Traffic Over Time": "流量趋势",
	"Acquisition": "来源获取",
	"Where visitors come from and which campaigns drive quality traffic.": "访客从哪里来，哪些推广活动带来高质量流量。",
	"Behavior": "内容消费",
	"How visitors consume content once they arrive.": "访客到达后的阅读与滚动行为。",
	"Scroll Depth shows how far visitors make it down the page. Recirculation tracks visitors who move into another tracked page.": "滚动深度=访客读到页面的程度；站内跳转率=继续进入其他已跟踪页面的访客占比。",
	"Scroll Depth": "滚动深度",
	"Referrers": "来源站点",
	"Source": "来源",
	"Countries": "国家/地区",
	"Country": "国家/地区",
	"Template": "模板",
	"Collection": "内容集合",
	"Top Pages": "热门页面",
	"Your highest-traffic routes in the current range.": "当前时段内流量最高的页面路径。",
	"Conversion": "转化",
	"Your configured funnels and goals turn tracked events into a business-ready conversion view.": "已配置的漏斗与转化目标把埋点事件汇总为可直接查看的转化视图。",
	"A simple funnel built from the real sequence of tracked visitor events.": "根据访客实际事件顺序自动生成的基础漏斗。",
	"Unique Visitors counts people who reached each step. Total Completions counts every time a goal or form was completed, including repeat actions from the same visitor.": "独立访客=到达该步骤的去重人数；总完成次数=目标或表单被完成的全部次数（含同一访客的重复操作）。",
	"Step Conv. is the share of first-step visitors who reached each step. Drop-off compares each step with the previous one.": "步骤转化率=到达该步骤的人占第一步访客的比例；流失率=相对上一步的流失比例。",
	"Step": "步骤",
	"Unique Visitors": "独立访客",
	"Step Conv.": "步骤转化率",
	"Drop-off": "流失率",
	"Set up a funnel in the Funnels page or keep tracking pageviews and events to let Analytics Hub detect one automatically.": "可在「转化漏斗」页配置漏斗，或继续记录浏览与事件，让 Analytics Hub 自动识别。",
	"Goal": "目标",
	"Total Completions": "总完成次数",
	"Visitor Conv.": "访客转化率",
	"Forms": "表单",
	"Form": "表单",
	"Total Submissions": "总提交次数",
	"Visitor Rate": "访客提交率",
	"Campaign Intelligence": "推广活动分析",
	"These source-level quality metrics are directional estimates based on tracked campaign traffic share.": "按来源统计的质量指标，依据已跟踪活动流量占比估算，仅供参考。",
	"Engaged": "互动率",
	"Recirc": "站内跳转",
	"Medium": "媒介",
	"Campaign": "活动",
	"Campaigns": "推广活动",
	"Type": "类型",
	"Value": "值",
	"Instrumentation": "事件埋点",
	"Custom events let you track product and conversion actions beyond pageviews.": "自定义事件用于跟踪浏览之外的业务与转化行为。",
	"Custom Events are named actions tracked from the site. Properties add extra context like variant, plan, form, or source.": "自定义事件=站点上报的命名动作；属性可附带版本、方案、表单、来源等补充信息。",
	"Custom Events": "自定义事件",
	"Event": "事件",
	"Page": "页面",
	"Count": "次数",
	"Event Trends": "事件趋势",
	"No custom events yet": "还没有自定义事件",
	"Call window.emAnalytics.track(name, props) from your site to start populating this view.": "在站点中调用 window.emAnalytics.track(name, props) 即可开始产生数据。",
	"Operations": "运营配置",
	"Configure reusable goals and funnels from the Goals and Funnels pages in the plugin navigation.": "可在插件导航的「转化目标」与「转化漏斗」页配置可复用的目标和漏斗。",
	"No data yet": "暂无数据",
	"Analytics will appear here once visitors start browsing your site.": "访客开始浏览站点后，这里会显示统计数据。",

	// 站点概览小组件（widget.js）
	"Views (7d)": "浏览量（7 天）",
	"Visitors (7d)": "访客数（7 天）",

	// 转化目标页（config-pages.js）
	"Configure conversions": "配置转化",
	"Create page, form, or event goals without touching code. Developers can still send custom events and make them selectable here.": "无需写代码即可创建页面、表单或事件目标；开发者也可以上报自定义事件，并在此处选择。",
	"Quick presets": "快捷预设",
	"Newsletter signup": "邮件订阅",
	"Contact form": "联系表单",
	"Pricing CTA click": "定价页按钮点击",
	"Thank you page": "感谢页",
	"Add Preset": "添加预设",
	"Add Goal": "新增目标",
	"Goal name": "目标名称",
	"Newsletter Signup": "邮件订阅",
	"Goal type": "目标类型",
	"Page target": "页面目标",
	"Form target": "表单目标",
	"Event target": "事件目标",
	"Active": "启用",
	"Include this goal in conversion reporting.": "在转化报表中统计此目标。",
	"Save Goal": "保存目标",
	"Configured Goals": "已配置目标",
	"Target": "目标值",
	"Status": "状态",
	"Paused": "已暂停",
	"Remove goal": "移除目标",
	"Delete Goal": "删除目标",
	"No goals configured yet. Start with a preset or add one manually.": "还没有配置目标，可从预设开始或手动新增。",
	"Configured Funnels": "已配置漏斗",
	"Funnel": "漏斗",
	"Steps": "步骤",
	"Remove funnel": "移除漏斗",
	"Delete Funnel": "删除漏斗",

	// 转化漏斗页（config-pages.js）
	"Guide users through a path": "引导访客完成路径",
	"Use presets for common conversion flows or define your own funnel using detected pages, forms, and events.": "可用常见转化流程的预设，也可用已发现的页面、表单和事件自定义漏斗。",
	"Lead generation": "线索获取",
	"Newsletter": "邮件订阅",
	"Contact": "联系",
	"Add Funnel": "新增漏斗",
	"Add step": "增加步骤",
	"Remove step": "减少步骤",
	"Funnel name": "漏斗名称",
	"Pricing Funnel": "定价页转化漏斗",
	"Show this funnel in the conversion dashboard.": "在转化看板中显示此漏斗。",
	"Save Funnel": "保存漏斗",
	"No funnels configured yet. Start with a preset and adjust it over time.": "还没有配置漏斗，可从预设开始，日后再调整。",

	// 自动识别漏斗与默认步骤标签（backends/*/reporting.js、helpers/funnels.js）
	"Detected Funnel": "自动识别漏斗",
	"Page View": "页面浏览",
	"Read": "阅读",
	"Plan Select": "方案选择",

	// 预设默认名称（config.js，写入配置后作为显示名）
	"Contact Form": "联系表单",
	"Pricing CTA Click": "定价页按钮点击",
	"Thank You Page": "感谢页",
	"Lead Generation Funnel": "线索获取漏斗",
	"Newsletter Funnel": "邮件订阅漏斗",
	"Blog Visit": "博客访问",
	"Newsletter Submit": "邮件订阅提交",
	"Contact Funnel": "联系转化漏斗",
	"Contact Page": "联系页",
	"Form Submit": "表单提交",
	"Pricing Page": "定价页",
	"CTA Click": "按钮点击",
	"Signup Submit": "注册提交",
};

const UI_TEMPLATES = [
	// dashboard.js
	["`Top page: ${topPage.pathname} (${formatNumber(topPage.views)} views)`", "`最高页面：${topPage.pathname}（${formatNumber(topPage.views)} 次浏览）`"],
	["`Top source: ${topReferrer[0]} (${formatNumber(topReferrer[1])})`", "`主要来源：${topReferrer[0]}（${formatNumber(topReferrer[1])}）`"],
	["`Top campaign: ${topCampaign[0]} (${formatNumber(topCampaign[1])})`", "`主要活动：${topCampaign[0]}（${formatNumber(topCampaign[1])}）`"],
	["`Last ${effectiveDays} days \\u00b7 ${dateFrom} to ${dateTo}`", "`最近 ${effectiveDays} 天 · ${dateFrom} 至 ${dateTo}`"],
	["`Properties: ${topEventName}`", "`属性：${topEventName}`"],
	// config-pages.js
	["`Step ${index} label`", "`第 ${index} 步说明`"],
	["`Step ${index} type`", "`第 ${index} 步类型`"],
	["`Step ${index} page target`", "`第 ${index} 步页面目标`"],
	["`Step ${index} form target`", "`第 ${index} 步表单目标`"],
	["`Step ${index} event target`", "`第 ${index} 步事件目标`"],
	["`Builder steps: ${stepCount}`", "`构建器步数：${stepCount}`"],
	// helpers/format.js（平均停留时长显示）
	["`${m}m ${s}s`", "`${m}分${s}秒`"],
	["`${s}s`", "`${s}秒`"],
];

const UI_FILES = [
	"index.js",
	"admin/dashboard.js",
	"admin/widget.js",
	"admin/components.js",
	"admin/config-pages.js",
	"admin/config.js",
	"helpers/format.js",
	"helpers/funnels.js",
	"backends/portable/reporting.js",
	"backends/cloudflare/reporting.js",
];

// 同一英文词在不同文件上下文含义不同（漏斗步骤名 vs 指标列名），先按文件覆盖再走通用词表
const UI_FILE_OVERRIDES = {
	"helpers/funnels.js": {
		"Engaged": "互动",
		"Recirculation": "站内跳转",
	},
};

function translateUi() {
	let applied = 0;
	const touched = [];
	for (const rel of UI_FILES) {
		const p = join(distRoot, rel);
		if (!existsSync(p)) continue;
		let src = readFileSync(p, "utf8");
		const before = src;
		for (const [from, to] of UI_TEMPLATES) {
			if (src.includes(from)) {
				src = src.split(from).join(to);
				applied++;
			}
		}
		const overrides = UI_FILE_OVERRIDES[rel] ?? {};
		for (const [en, zh] of Object.entries({ ...UI_TRANSLATIONS, ...overrides })) {
			const lit = `"${en}"`;
			if (src.includes(lit)) {
				src = src.split(lit).join(`"${zh}"`);
				applied++;
			}
		}
		if (src !== before) {
			writeFileSync(p, src);
			touched.push(rel);
		}
	}
	return { applied, touched };
}

const tr = translateUi();
const zhMarker = existsSync(join(distRoot, "admin/dashboard.js")) && readFileSync(join(distRoot, "admin/dashboard.js"), "utf8").includes("流量统计");
const status = [];
if (done.length) status.push("patched: " + done.join(","));
else status.push("structural already patched");
if (tr.applied > 0) status.push(`ui-zh: ${tr.applied} literals in ${tr.touched.join(",")}`);
else if (zhMarker) status.push("ui-zh: already translated");
else {
	console.error("[patch-em-analytics-hub] UI translation anchors not found (plugin version changed?); abort");
	process.exit(1);
}
console.log("[patch-em-analytics-hub] " + status.join(" | "));