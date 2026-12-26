/** 插件分类显示名（统一从 taxonomy.ts 派生，唯一 SSOT）。
 *  旧 22 标签的两套中文名（categories.ts 旧表 / xsl-cat-labels.json）已废止，历史名只留在 taxonomy.L2.legacyZh。
 *  catLabel / kindLabel / platformLabel 保留原签名，调用方不用改。 */
import { TAXONOMY_L2, TAXONOMY_FALLBACK, l2Label } from "../data/taxonomy";

/** 22 个标签的展示名（21 个二级 + 兜底 other），由 taxonomy 派生 */
export const CATEGORY_LABELS: Record<string, { en: string; zh: string }> = Object.fromEntries([
	...TAXONOMY_L2.map((l) => [l.slug, { en: l.en, zh: l.zh }]),
	[TAXONOMY_FALLBACK.slug, { en: TAXONOMY_FALLBACK.en, zh: TAXONOMY_FALLBACK.zh }],
]);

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
	return l2Label(slug, lang === "zh-CN" ? "zh-CN" : "en");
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

/** 兜底分类计数（DB 不可用时的静态快照；实时值走 utils/site-stats.ts › catCounts）。 */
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