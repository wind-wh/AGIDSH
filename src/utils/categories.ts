/** 22 个插件分类的中英显示名映射（slug -> label）。 */

export const CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
	"session-context": { en: "Sessions & Context", zh: "会话与上下文" },
	"dev-workflow": { en: "Dev Workflow", zh: "开发工作流" },
	"preset-prompt": { en: "Presets & Prompts", zh: "预设与提示词" },
	"client-launcher": { en: "Clients & Launchers", zh: "客户端与启动器" },
	"vision-media": { en: "Vision & Media", zh: "视觉与媒体" },
	"model-routing": { en: "Model Routing", zh: "模型路由" },
	"ui-theme": { en: "UI & Themes", zh: "界面与主题" },
	"notify-remote": { en: "Notify & Remote", zh: "通知与远程" },
	"approval-security": { en: "Approval & Security", zh: "审批与安全" },
	"memory-knowledge": { en: "Memory & Knowledge", zh: "记忆与知识" },
	productivity: { en: "Productivity", zh: "效率工具" },
	"subagent-multi": { en: "Sub-agents & Multi", zh: "子智能体与多代理" },
	"docs-writing": { en: "Docs & Writing", zh: "文档与写作" },
	"search-web": { en: "Search & Web", zh: "搜索与网络" },
	"data-analysis": { en: "Data Analysis", zh: "数据分析" },
	"usage-cost": { en: "Usage & Cost", zh: "用量与成本" },
	"market-collection": { en: "Markets & Collections", zh: "市场与合集" },
	"runtime-inject": { en: "Runtime Inject", zh: "运行时注入" },
	"pet-fun": { en: "Pet & Fun", zh: "趣味插件" },
	"migrate-compat": { en: "Migrate & Compat", zh: "迁移与兼容" },
	"learn-tutorial": { en: "Learn & Tutorial", zh: "学习与教程" },
	other: { en: "Other", zh: "其他" },
};

/** kind（plugin/client/bundle/…）的显示名 */
export const KIND_LABELS: Record<string, { en: string; zh: string }> = {
	plugin: { en: "Plugin", zh: "插件" },
	client: { en: "Client", zh: "客户端" },
	bundle: { en: "Bundle", zh: "套件" },
	collection: { en: "Collection", zh: "合集" },
	skin: { en: "Skin", zh: "皮肤" },
	resource: { en: "Resource", zh: "资源" },
};

export const PLATFORM_LABELS: Record<string, { en: string; zh: string }> = {
	plugin: { en: "DSH Plugin", zh: "DSH 插件" },
	"desktop-client": { en: "Desktop Client", zh: "桌面客户端" },
	marketplace: { en: "Marketplace", zh: "插件市场" },
	"tool-marketplace": { en: "Tool Marketplace", zh: "工具市场" },
	"runtime-router": { en: "Runtime Router", zh: "运行时路由" },
	skill: { en: "Skill", zh: "技能" },
};

export function catLabel(slug: string, lang: string): string {
	const hit = CATEGORY_LABELS[slug];
	if (!hit) return slug;
	return lang === "zh-CN" ? hit.zh : hit.en;
}

export function kindLabel(kind: string, lang: string): string {
	const hit = KIND_LABELS[kind];
	if (!hit) return kind || "—";
	return lang === "zh-CN" ? hit.zh : hit.en;
}

export function platformLabel(p: string, lang: string): string {
	const hit = PLATFORM_LABELS[p];
	if (!hit) return p;
	return lang === "zh-CN" ? hit.zh : hit.en;
}

/** 兜底快照：已收录插件总数（2026-12-22 生产 9,997；实时值走 utils/site-stats.ts）。 */
export const PLUGIN_TOTAL = 9997;

/** 兜底快照：已收录作者数（实时值走 utils/site-stats.ts）。 */
export const AUTHOR_TOTAL = 373;

/** 兜底快照：全部插件 Star 总和（实时值走 utils/site-stats.ts）。 */
export const STAR_TOTAL = 1910623;

/** 分类展示顺序与条目数（源：ec_plugins locale=en，2026-12 实测统计）。 */
export const PLUGIN_CATEGORIES: { slug: string; count: number }[] = [
	{ slug: "session-context", count: 2257 },
	{ slug: "dev-workflow", count: 2205 },
	{ slug: "preset-prompt", count: 1477 },
	{ slug: "client-launcher", count: 1276 },
	{ slug: "vision-media", count: 1147 },
	{ slug: "model-routing", count: 1116 },
	{ slug: "ui-theme", count: 1094 },
	{ slug: "notify-remote", count: 1022 },
	{ slug: "approval-security", count: 983 },
	{ slug: "memory-knowledge", count: 878 },
	{ slug: "productivity", count: 811 },
	{ slug: "subagent-multi", count: 766 },
	{ slug: "docs-writing", count: 760 },
	{ slug: "search-web", count: 699 },
	{ slug: "data-analysis", count: 576 },
	{ slug: "usage-cost", count: 520 },
	{ slug: "market-collection", count: 426 },
	{ slug: "runtime-inject", count: 413 },
	{ slug: "pet-fun", count: 339 },
	{ slug: "migrate-compat", count: 230 },
	{ slug: "learn-tutorial", count: 76 },
	{ slug: "other", count: 7 },
];
