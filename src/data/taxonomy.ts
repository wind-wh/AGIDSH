/** 插件分类体系 v1.3 —— 唯一 SSOT（对应 deliverables/strategy/18-插件页分类体系-v1.md + 18-plugin-taxonomy.json）。
 *
 *  四层：
 *  - 主分类 L1（9）：插件只设 1 个主分类（primaryRank 最小者所属一级），导航 / 面包屑 / 卡片徽标只认它；
 *  - 二级类目 L2（21 + 兜底 other）：slug = 原 22 个标签 slug（1:1，不迁移存量 JSON）；
 *  - 场景专区（7 上线 + 4 候选）：跨类目策展，不参与计数去重，不占一级导航；
 *  - 原始标签 legacy（22）：数据层冻结只读，仅作兼容别名与旧 URL 301 来源。
 *
 *  改一个类目名 / 归属 = 改这里一行；改完跑 `npm run validate:taxonomy`。 */
export type L1Code = "D1" | "D2" | "D3" | "D4" | "D5" | "D6" | "D7" | "D8" | "D9";
export type ZoneSlug = "opc-one-person" | "writing" | "visual" | "research" | "automation" | "fun" | "radar";
export type LegacySceneSlug =
	| "writing"
	| "visual"
	| "coding"
	| "office"
	| "research"
	| "automation"
	| "memory"
	| "model"
	| "safety"
	| "fun"
	| "image"
	| "learn"
	| "radar"
	| "entry";

export interface L1Def {
	code: L1Code;
	slug: string;
	zh: string;
	en: string;
	tagline: string;
	order: number;
}

export interface L2Def {
	slug: string;
	zh: string;
	en: string;
	l1: L1Code;
	/** 历史中文名（两套旧映射的并集），只做溯源，不出现在页面 */
	legacyZh: string[];
	/** 数字越小越优先；主分类 = 命中的 L2 里 primaryRank 最小者所属 L1 */
	primaryRank: number;
	change: "keep" | "unify-display" | "rename-plain";
}

export interface ZoneDef {
	slug: ZoneSlug;
	zh: string;
	en: string;
	order: number;
	source: string;
	type: "identity" | "task";
	flagship: boolean;
	secondary: boolean;
	boundary: string;
	l1: L1Code[];
	color: string;
	/** 一句话副题（页面 H1 下，不含评价词） */
	tagline: string;
	subScenes: string[];
	searchTerms: string[];
}

export interface ZoneCandidate {
	slug: string;
	zh: string;
	en: string;
	boundary: string;
	l1: L1Code[];
	minCurated: number;
	note?: string;
}

/** 9 个一级类目（按用户动线：构建 → 智能 → 模型 → 数据 → 产出 → 提效 → 保障 → 入口 → 学习） */
export const TAXONOMY_L1: L1Def[] = [
	{ code: "D1", slug: "development", zh: "开发与工程", en: "Development & Engineering", tagline: "写代码、跑工具、改底层、迁版本", order: 1 },
	{ code: "D2", slug: "agents", zh: "智能体与编排", en: "Agents & Orchestration", tagline: "会话上下文、多智能体、提示词与技能", order: 2 },
	{ code: "D3", slug: "models", zh: "模型与成本", en: "Models & Cost", tagline: "接模型、切模型、看用量与花费", order: 3 },
	{ code: "D4", slug: "knowledge-data", zh: "知识与数据", en: "Knowledge & Data", tagline: "记忆、知识库、联网搜索、数据分析", order: 4 },
	{ code: "D5", slug: "content-design", zh: "内容与设计", en: "Content & Design", tagline: "写文档、做图做视频、界面与主题", order: 5 },
	{ code: "D6", slug: "office", zh: "办公与效率", en: "Office & Efficiency", tagline: "日常任务、定时、通知、远程", order: 6 },
	{ code: "D7", slug: "safety", zh: "安全与治理", en: "Safety & Governance", tagline: "审批、权限、防误删", order: 7 },
	{ code: "D8", slug: "entry", zh: "入口与生态", en: "Entry & Ecosystem", tagline: "客户端、启动器、市场与合集", order: 8 },
	{ code: "D9", slug: "learn-fun", zh: "学习与趣味", en: "Learning & Fun", tagline: "学 DSH、教程、桌宠与娱乐", order: 9 },
];

/** 21 个二级类目（slug 与 21 个实体原标签一一对应，零迁移） */
export const TAXONOMY_L2: L2Def[] = [
	{ slug: "dev-workflow", zh: "开发工作流", en: "Dev Workflow", l1: "D1", legacyZh: ["开发工作流", "开发与代码工作流"], primaryRank: 1, change: "unify-display" },
	{ slug: "session-context", zh: "会话与上下文", en: "Sessions & Context", l1: "D2", legacyZh: ["会话与上下文"], primaryRank: 2, change: "keep" },
	{ slug: "model-routing", zh: "模型接入与路由", en: "Models & Routing", l1: "D3", legacyZh: ["模型路由", "模型与路由"], primaryRank: 3, change: "unify-display" },
	{ slug: "preset-prompt", zh: "提示词与技能", en: "Prompts & Skills", l1: "D2", legacyZh: ["预设与提示词", "提示词与技能"], primaryRank: 4, change: "unify-display" },
	{ slug: "memory-knowledge", zh: "记忆与知识库", en: "Memory & Knowledge", l1: "D4", legacyZh: ["记忆与知识", "记忆与知识库"], primaryRank: 5, change: "unify-display" },
	{ slug: "subagent-multi", zh: "多智能体与并行", en: "Sub-agents & Multi", l1: "D2", legacyZh: ["子智能体与多代理", "子代理与编排"], primaryRank: 6, change: "unify-display" },
	{ slug: "docs-writing", zh: "文档与写作", en: "Docs & Writing", l1: "D5", legacyZh: ["文档与写作"], primaryRank: 7, change: "keep" },
	{ slug: "vision-media", zh: "视觉与多媒体", en: "Vision & Media", l1: "D5", legacyZh: ["视觉与媒体", "视觉与多媒体"], primaryRank: 8, change: "unify-display" },
	{ slug: "search-web", zh: "搜索与联网", en: "Search & Web", l1: "D4", legacyZh: ["搜索与网络", "搜索与联网"], primaryRank: 9, change: "unify-display" },
	{ slug: "runtime-inject", zh: "运行时扩展", en: "Runtime & Extension", l1: "D1", legacyZh: ["运行时注入", "运行时与注入"], primaryRank: 10, change: "rename-plain" },
	{ slug: "usage-cost", zh: "用量与花费", en: "Usage & Cost", l1: "D3", legacyZh: ["用量与成本", "用量与计费"], primaryRank: 11, change: "unify-display" },
	{ slug: "ui-theme", zh: "界面与主题", en: "UI & Themes", l1: "D5", legacyZh: ["界面与主题"], primaryRank: 12, change: "keep" },
	{ slug: "data-analysis", zh: "数据分析", en: "Data Analysis", l1: "D4", legacyZh: ["数据分析", "数据与分析"], primaryRank: 13, change: "unify-display" },
	{ slug: "productivity", zh: "效率与任务", en: "Productivity & Tasks", l1: "D6", legacyZh: ["效率工具", "效率与任务"], primaryRank: 14, change: "unify-display" },
	{ slug: "migrate-compat", zh: "迁移与兼容", en: "Migration & Compatibility", l1: "D1", legacyZh: ["迁移与兼容"], primaryRank: 15, change: "keep" },
	{ slug: "notify-remote", zh: "通知与远程", en: "Notify & Remote", l1: "D6", legacyZh: ["通知与远程"], primaryRank: 16, change: "keep" },
	{ slug: "approval-security", zh: "审批与安全", en: "Approval & Security", l1: "D7", legacyZh: ["审批与安全"], primaryRank: 17, change: "keep" },
	{ slug: "client-launcher", zh: "客户端与启动器", en: "Clients & Launchers", l1: "D8", legacyZh: ["客户端与启动器"], primaryRank: 18, change: "keep" },
	{ slug: "market-collection", zh: "市场与合集", en: "Markets & Collections", l1: "D8", legacyZh: ["市场与合集"], primaryRank: 19, change: "keep" },
	{ slug: "learn-tutorial", zh: "学习与教程", en: "Learn & Tutorial", l1: "D9", legacyZh: ["学习与教程", "教程与学习"], primaryRank: 20, change: "unify-display" },
	{ slug: "pet-fun", zh: "桌宠与娱乐", en: "Pets & Fun", l1: "D9", legacyZh: ["趣味插件", "桌宠与娱乐"], primaryRank: 21, change: "unify-display" },
];

/** 兜底池：仅 `other` 标签的插件，不进导航、不进二级筛选，只留全量检索 */
export const TAXONOMY_FALLBACK = {
	slug: "other",
	zh: "其他（兜底）",
	en: "Other",
	inNav: false,
	rule: "不进导航与二级筛选，仅全量检索可见；数量超过 50 或季度审计可归位时逐条人工再分配",
} as const;

/** 7 个上线专区（6 个旧场景保留改版 + 1 个新建 OPC）；顺序即导航顺序 */
export const ZONES: ZoneDef[] = [
	{
		slug: "opc-one-person",
		zh: "OPC·一人公司",
		en: "OPC · One-Person Company",
		order: 0,
		source: "new",
		type: "identity",
		flagship: true,
		secondary: false,
		boundary: "一个人跑完：找选题 → 做内容 → 找客户 → 交付 → 报价记账与合规",
		tagline: "一个人跑完：找选题、做内容、找客户、交付、记账与合规",
		l1: ["D5", "D6", "D4", "D7"],
		color: "#ffb020",
		subScenes: ["找选题", "做内容", "找客户", "交付", "合规与账"],
		searchTerms: ["一人公司", "OPC", "接单", "自由职业", "个人工作室", "做内容", "报价", "发票", "记账"],
	},
	{
		slug: "writing",
		zh: "写东西·做内容",
		en: "Writing & Content",
		order: 1,
		source: "S01",
		type: "task",
		flagship: false,
		secondary: false,
		boundary: "文案、改稿、选题、长文、小说、公文",
		tagline: "文案、改稿、找选题、写长篇",
		l1: ["D5", "D4"],
		color: "#ff6b35",
		subScenes: ["公众号 / 小红书文案", "风格改稿", "追热点找选题", "小说短剧剧本", "公文材料"],
		searchTerms: ["写文案", "改稿", "写小说", "公文", "小红书文案", "周报"],
	},
	{
		slug: "visual",
		zh: "做图·做视频·做演示",
		en: "Visual & Media",
		order: 2,
		source: "S02+S11",
		type: "task",
		flagship: false,
		secondary: false,
		boundary: "架构图、PPT、信息图、封面、视频、看图、生图、OCR",
		tagline: "架构图、信息图、PPT、封面、视频、看图、生图",
		l1: ["D5"],
		color: "#4fa3d1",
		subScenes: ["架构 / 流程图", "PPT / 演示稿", "信息图海报", "看图 / OCR", "聊天里生图", "视频动画"],
		searchTerms: ["画架构图", "做 PPT", "做海报", "做封面", "做信息图", "剪视频", "看图", "OCR", "生图", "抠图"],
	},
	{
		slug: "research",
		zh: "查资料·做分析",
		en: "Research & Analysis",
		order: 3,
		source: "S05",
		type: "task",
		flagship: false,
		secondary: false,
		boundary: "联网调研、竞品、看板、读长文论文",
		tagline: "联网检索、批量阅读、汇总",
		l1: ["D4", "D5"],
		color: "#a78bfa",
		subScenes: ["联网调研", "行业 / 竞品", "数据看板", "读长文论文"],
		searchTerms: ["联网搜索", "查资料", "做调研", "竞品分析", "找论文", "读长文"],
	},
	{
		slug: "automation",
		zh: "让它自己动手",
		en: "Automation & Remote",
		order: 4,
		source: "S06",
		type: "task",
		flagship: false,
		secondary: false,
		boundary: "浏览器操作填表、定时任务、接聊天、远程与手机",
		tagline: "开浏览器、点网页、按时干活",
		l1: ["D6", "D2"],
		color: "#f472b6",
		subScenes: ["网页操作填表", "定时任务", "接进聊天", "远程与手机"],
		searchTerms: ["操作浏览器", "自动填表", "定时任务", "手机远程", "接微信", "接飞书"],
	},
	{
		slug: "fun",
		zh: "好玩·界面",
		en: "Fun & UI",
		order: 5,
		source: "S10",
		type: "task",
		flagship: false,
		secondary: true,
		boundary: "桌宠、皮肤、壁纸、小玩具",
		tagline: "宠物、皮肤、壁纸，让终端不那么闷",
		l1: ["D9", "D5"],
		color: "#94a3b8",
		subScenes: ["桌面宠物", "主题皮肤", "壁纸", "小玩具"],
		searchTerms: ["桌宠", "皮肤", "壁纸", "主题", "好玩", "界面美化"],
	},
	{
		slug: "radar",
		zh: "刷内容·追资讯",
		en: "Feeds & Radar",
		order: 6,
		source: "S13",
		type: "task",
		flagship: false,
		secondary: false,
		boundary: "跨平台内容流、B站/抖音日报、RSS、新词雷达",
		tagline: "全网内容流、B 站日报、抖音与 RSS",
		l1: ["D4", "D6"],
		color: "#e879f9",
		subScenes: ["跨平台内容订阅", "B 站日报", "抖音观看日报", "RSS 伴读", "AI 新词雷达"],
		searchTerms: ["刷B站", "看B站", "抖音", "RSS", "热点", "资讯", "日报", "新词"],
	},
];

/** 4 个候选专区：登记不进导航，凑够 ≥5 条编辑精选再升上线 */
export const ZONE_CANDIDATES: ZoneCandidate[] = [
	{ slug: "education", zh: "教育学习", en: "Education & Learning", boundary: "教师备课、学生学习计划、题库与课程（区别于 D9：D9 学 DSH，本专区用 DSH 教与学）", l1: ["D4", "D5", "D9"], minCurated: 5, note: "关键词命中 5 条精选，优先补编辑策展" },
	{ slug: "team-collab", zh: "团队协作", en: "Team Collaboration", boundary: "会议、文档协同、IM 接入、工单客服", l1: ["D6", "D5", "D4"], minCurated: 5 },
	{ slug: "investing", zh: "投资理财", en: "Investing & Finance", boundary: "行情、财报、量化、记账与费用跟踪", l1: ["D4", "D6"], minCurated: 5 },
	{ slug: "ecommerce", zh: "电商运营", en: "E-commerce Operations", boundary: "选品、上架、客服、投放素材", l1: ["D5", "D6", "D4"], minCurated: 5 },
];

/** 旧 13 场景 + 平台层的逐条处置（§7.1）：keep-zone = 原 URL 改版为专区；merge = 并入专区；dissolve = 撤并到一级类目页（301） */
export interface LegacySceneDisposition {
	disposition: "keep-zone" | "merge" | "dissolve";
	target: { kind: "zone"; slug: ZoneSlug } | { kind: "l1"; code: L1Code };
	nameZh: string;
}

export const LEGACY_SCENE_DISPOSITIONS: Record<LegacySceneSlug, LegacySceneDisposition> = {
	writing: { disposition: "keep-zone", target: { kind: "zone", slug: "writing" }, nameZh: "S01 写东西·做内容" },
	visual: { disposition: "keep-zone", target: { kind: "zone", slug: "visual" }, nameZh: "S02 做图·做视频·做演示" },
	coding: { disposition: "dissolve", target: { kind: "l1", code: "D1" }, nameZh: "S03 写代码·做小工具" },
	office: { disposition: "dissolve", target: { kind: "l1", code: "D6" }, nameZh: "S04 处理文档·表格·PDF" },
	research: { disposition: "keep-zone", target: { kind: "zone", slug: "research" }, nameZh: "S05 查资料·做分析" },
	automation: { disposition: "keep-zone", target: { kind: "zone", slug: "automation" }, nameZh: "S06 让它自己动手" },
	memory: { disposition: "dissolve", target: { kind: "l1", code: "D4" }, nameZh: "S07 给它装上记忆和知识" },
	model: { disposition: "dissolve", target: { kind: "l1", code: "D3" }, nameZh: "S08 换模型·看花费" },
	safety: { disposition: "dissolve", target: { kind: "l1", code: "D7" }, nameZh: "S09 防呆·权限·装坏能退" },
	fun: { disposition: "keep-zone", target: { kind: "zone", slug: "fun" }, nameZh: "S10 好玩·界面" },
	image: { disposition: "merge", target: { kind: "zone", slug: "visual" }, nameZh: "S11 看图·生图" },
	learn: { disposition: "dissolve", target: { kind: "l1", code: "D9" }, nameZh: "S12 学习·上手" },
	radar: { disposition: "keep-zone", target: { kind: "zone", slug: "radar" }, nameZh: "S13 刷内容·追资讯" },
	entry: { disposition: "dissolve", target: { kind: "l1", code: "D8" }, nameZh: "P01 入口与分发" },
};

/** 旧 primaryScene → 所属专区（撤并的 7 个旧场景没有专区，只回一级类目池） */
export const ZONE_OF_LEGACY_SCENE: Record<LegacySceneSlug, ZoneSlug | null> = {
	writing: "writing",
	visual: "visual",
	image: "visual",
	research: "research",
	automation: "automation",
	fun: "fun",
	radar: "radar",
	coding: null,
	office: null,
	memory: null,
	model: null,
	safety: null,
	learn: null,
	entry: null,
};

// ───────────────────────── 派生索引与查询 ─────────────────────────

export const L1_BY_CODE: Record<L1Code, L1Def> = Object.fromEntries(TAXONOMY_L1.map((l) => [l.code, l])) as Record<L1Code, L1Def>;
export const L1_BY_SLUG: Record<string, L1Def> = Object.fromEntries(TAXONOMY_L1.map((l) => [l.slug, l]));
export const L2_BY_SLUG: Record<string, L2Def> = Object.fromEntries(TAXONOMY_L2.map((l) => [l.slug, l]));
export const ZONE_BY_SLUG: Record<string, ZoneDef> = Object.fromEntries(ZONES.map((z) => [z.slug, z]));

/** 旧 22 个标签 slug（21 实体 + other）：taxonomy 的 21 个 L2 + 兜底 */
export const LEGACY_TAG_SLUGS: string[] = [...TAXONOMY_L2.map((l) => l.slug), TAXONOMY_FALLBACK.slug];

/** 9 个一级类目下的二级 slug 列表 */
export function l2SlugsOfL1(code: L1Code): string[] {
	return TAXONOMY_L2.filter((l) => l.l1 === code).map((l) => l.slug);
}

export function isL1Slug(slug: string | null | undefined): slug is string {
	return !!slug && slug in L1_BY_SLUG;
}

export function isL2Slug(slug: string | null | undefined): slug is string {
	return !!slug && slug in L2_BY_SLUG;
}

export function isZoneSlug(slug: string | null | undefined): slug is ZoneSlug {
	return !!slug && slug in ZONE_BY_SLUG;
}

/** 22 个标签（含 other）都有去处：返回 L2 或兜底 slug */
export function normalizeTag(tag: string): string | null {
	if (tag === TAXONOMY_FALLBACK.slug) return TAXONOMY_FALLBACK.slug;
	return tag in L2_BY_SLUG ? tag : null;
}

/** 主分类判定：命中的 L2 里 primaryRank 最小者所属 L1；只有 other 或无有效标签 → other */
export function primaryL2Slug(categories: string[] | null | undefined): string {
	const valid = (categories || []).filter((c) => c in L2_BY_SLUG);
	if (!valid.length) return TAXONOMY_FALLBACK.slug;
	valid.sort((a, b) => L2_BY_SLUG[a].primaryRank - L2_BY_SLUG[b].primaryRank);
	return valid[0];
}

export function primaryL1Code(categories: string[] | null | undefined): L1Code | "other" {
	const l2 = primaryL2Slug(categories);
	return l2 in L2_BY_SLUG ? L2_BY_SLUG[l2].l1 : "other";
}

/** 该插件命中的所有一级（按动线排序、去重）——用于「跨一级命中」与分类计数 */
export function l1CodesOf(categories: string[] | null | undefined): L1Code[] {
	const hit = new Set<L1Code>();
	for (const c of categories || []) {
		const l2 = c in L2_BY_SLUG ? L2_BY_SLUG[c] : null;
		if (l2) hit.add(l2.l1);
	}
	return TAXONOMY_L1.filter((l) => hit.has(l.code)).map((l) => l.code);
}

/** 该插件命中的二级类目（按 primaryRank 升序、去重） */
export function l2SlugsOf(categories: string[] | null | undefined): string[] {
	const hit = new Set<string>();
	for (const c of categories || []) if (c in L2_BY_SLUG) hit.add(c);
	return [...hit].sort((a, b) => L2_BY_SLUG[a].primaryRank - L2_BY_SLUG[b].primaryRank);
}

/** 展示：L2 展示名（新 SSOT）；未知 slug 原样返回 */
export function l2Label(slug: string, lang = "zh-CN"): string {
	if (slug === TAXONOMY_FALLBACK.slug) return lang === "zh-CN" ? TAXONOMY_FALLBACK.zh : TAXONOMY_FALLBACK.en;
	const hit = L2_BY_SLUG[slug];
	return hit ? (lang === "zh-CN" ? hit.zh : hit.en) : slug;
}

export function l1Label(code: L1Code | "other", lang = "zh-CN"): string {
	if (code === "other") return lang === "zh-CN" ? TAXONOMY_FALLBACK.zh : TAXONOMY_FALLBACK.en;
	const hit = L1_BY_CODE[code];
	return hit ? (lang === "zh-CN" ? hit.zh : hit.en) : code;
}

