/** 场景专区（7 个上线专区 = 6 个旧场景保留改版 + 1 个新建 OPC·一人公司）。
 *  数据源是 `src/data/taxonomy.ts`（唯一 SSOT）；这里只做页面层的派生视图（卡片配色 / 编号 / 搜索词）。
 *  专区不是分类：回答「谁、在什么阶段、要干成什么事」，跨类目、不参与导航计数去重。
 *  改一个专区 = 改 taxonomy.ts；新增专区 = 追加一处并跑 `npm run validate:taxonomy`。 */
import { ZONES, ZONE_BY_SLUG, type ZoneSlug } from "./taxonomy.ts";

export type SceneSlug = ZoneSlug;

export interface SceneDef {
	id: string;
	slug: SceneSlug;
	order: number;
	nameZh: string;
	nameEn: string;
	/** 专区一句话（≤18 字） */
	taglineZh: string;
	taglineEn: string;
	/** 专区页 H1 下副题 */
	descZh: string;
	descEn: string;
	subScenes: string[];
	searchTerms: string[];
	/** 是否进专区卡 / chips */
	inNav: boolean;
	/** 次要专区（弱化样式、末位） */
	isSecondary: boolean;
	/** 旗舰专区（OPC） */
	isFlagship: boolean;
	/** 旧字段保留：专区都不再是平台层 */
	isPlatform: boolean;
	color: string;
}

const ID_OF: Record<ZoneSlug, string> = {
	"opc-one-person": "Z0",
	writing: "Z1",
	visual: "Z2",
	research: "Z3",
	automation: "Z4",
	fun: "Z5",
	radar: "Z6",
};

export const SCENES: SceneDef[] = [...ZONES]
	.sort((a, b) => a.order - b.order)
	.map((z) => ({
		id: ID_OF[z.slug],
		slug: z.slug,
		order: z.order,
		nameZh: z.zh,
		nameEn: z.en,
		taglineZh: z.tagline,
		taglineEn: z.boundary,
		descZh: `${z.boundary}。`,
		descEn: z.boundary,
		subScenes: z.subScenes,
		searchTerms: z.searchTerms,
		inNav: true,
		isSecondary: !!z.secondary,
		isFlagship: !!z.flagship,
		isPlatform: false,
		color: z.color,
	}));

export const SCENE_BY_SLUG: Record<string, SceneDef> = Object.fromEntries(SCENES.map((s) => [s.slug, s]));

/** 专区卡 / chips / 上下专区环 */
export const NAV_SCENES: SceneDef[] = SCENES.filter((s) => s.inNav).sort((a, b) => a.order - b.order);

export function getScene(slug: string | undefined | null): SceneDef | null {
	if (!slug) return null;
	return SCENE_BY_SLUG[slug] ?? null;
}

/** 专区页的站内路径（调用方拼 locale 前缀与尾斜杠） */
export function scenePath(slug: SceneSlug | string): string {
	return `plugins/scene/${slug}/`;
}

export function sceneAnchor(slug: SceneSlug | string): string {
	const s = SCENE_BY_SLUG[slug];
	return s ? `z${String(s.order).padStart(2, "0")}` : "";
}

/** 专区名禁用词（validate-taxonomy 与文案评审共用） */
export const BANNED_SCENE_WORDS = [
	"会话", "上下文", "运行时", "注入", "编排", "子代理", "模型路由", "RAG", "Agent", "Prompt", "Token",
	"Skill", "MCP", "Harness", "引擎", "框架", "评测", "审计", "最热", "官方", "TOP",
];

export const ZONE_SLUGS: ZoneSlug[] = SCENES.map((s) => s.slug);
export { ZONE_BY_SLUG, ZONES };