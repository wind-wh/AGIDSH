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

/** 兜底快照：已收录插件总数（2026-12-30 生产 10,977；实时值走 utils/site-stats.ts）。 */
export const PLUGIN_TOTAL = 10977;

/** 兜底快照：已收录作者数（zh-CN 口径；实时值走 utils/site-stats.ts）。 */
export const AUTHOR_TOTAL = 373;

/** 兜底快照：全部插件 Star 总和（2026-12-30 生产 2,066,851；实时值走 utils/site-stats.ts）。 */
export const STAR_TOTAL = 2066851;

/** 兜底分类计数（DB 不可用时的静态快照；实时值走 utils/site-stats.ts › catCounts）。 */
export const PLUGIN_CATEGORIES: { slug: string; count: number }[] = [
	{ slug: "session-context", count: 2657 },
	{ slug: "dev-workflow", count: 2549 },
	{ slug: "preset-prompt", count: 1756 },
	{ slug: "client-launcher", count: 1366 },
	{ slug: "vision-media", count: 1326 },
	{ slug: "model-routing", count: 1280 },
	{ slug: "ui-theme", count: 1221 },
	{ slug: "notify-remote", count: 1128 },
	{ slug: "approval-security", count: 1101 },
	{ slug: "memory-knowledge", count: 987 },
	{ slug: "productivity", count: 943 },
	{ slug: "docs-writing", count: 920 },
	{ slug: "subagent-multi", count: 847 },
	{ slug: "search-web", count: 727 },
	{ slug: "data-analysis", count: 701 },
	{ slug: "usage-cost", count: 583 },
	{ slug: "runtime-inject", count: 443 },
	{ slug: "market-collection", count: 438 },
	{ slug: "pet-fun", count: 373 },
	{ slug: "migrate-compat", count: 237 },
	{ slug: "learn-tutorial", count: 78 },
	{ slug: "other", count: 1 },
];