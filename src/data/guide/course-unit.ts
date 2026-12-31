/**
 * 互动课件原生单元类型定义（16 号方案第 5 章）
 * 纯类型声明，无运行时依赖；所有字段可在 Node 22 原生 strip-types 下擦除。
 */

export type GuideSectionKey = "install" | "use" | "plugins" | "develop" | "arch" | "reference";

export type FactSurface = "desktop" | "web-cli" | "python-sdk" | "index-service" | "cross";

export type EvidenceType =
	| "official-doc"
	| "official-source"
	| "official-release"
	| "site-db"
	| "local-run"
	| "screenshot";

export interface FactItem {
	id: string;
	/** 一句完整白描陈述，直接进入页面公开事实核对表 */
	text: string;
	surface: FactSurface;
	version: string;
	os: string[];
	verifiedAt: string;
	evidenceType: EvidenceType;
	/** 官方 GitHub 链接必须钉 commit，不得使用 blob/master/ */
	sourceUrl: string;
	/** 若使用 SSOT ref，如 OFFICIAL_DESKTOP.installerVersion */
	ref?: string;
	/** local-run / screenshot 必填，或附 publicImage */
	evidencePath?: string;
	/** 脱敏公开图键名（对应 assets/<imageKey>.webp 或线上 /dsh/course/<unitId>/<imageKey>.webp） */
	imageKey?: string;
	/** 官方仓库相对文件路径，供 guide-fact-drift 比对 blob SHA */
	sourcePath?: string;
	blobSha?: string;
	/** 标记该事实记录的是历史版本（旧界面/旧行为）或未在最新基线复跑的证据，仅作版本对照 */
	historical?: boolean;
	/** historical 为真时必填：一句话说明历史依据或未复跑原因 */
	historicalNote?: string;
}

export interface CourseMeta {
	/** <section>/<slug>，如 install/desktop-app */
	unitId: string;
	section: GuideSectionKey;
	slug: string;
	canonical: string;
	/** 页面核心标题（H1 与 SEO 标题主体），<=30 汉字 */
	title: string;
	/** 完整 <title> 标签文本（含站点名后缀） */
	titleTag: string;
	/** 独立人工撰写描述，50–120 汉字 */
	description: string;
	level: "A" | "B" | "S";
	sectionTitleZh: string;
	/** 引用的 sources.lock.json baseline key */
	baselineKeys: string[];
}

export interface QuickFactRow {
	label: string;
	value: string;
	factRef?: string;
}

export interface DocImage {
	imageKey: string;
	alt: string;
}

export interface DocSection {
	/** 稳定锚点 id，如 close-vs-quit */
	id: string;
	heading: string;
	/** 1 结论句（白描，不整句加粗） */
	conclusionZh: string;
	/** 2 适用条件（surface/版本/系统/前置） */
	appliesLine: string;
	/** 3 操作步骤 */
	steps: string[];
	commands?: string[];
	images?: DocImage[];
	/** 4 边界与例外（1-3 条） */
	boundaries: string[];
	factRefs: string[];
	relatedUrl?: string;
	termsGroupIds?: string[];
}

export type ScreenAct = "起" | "承" | "转" | "合";
export type ScreenTemplate = "T1" | "T2" | "T3" | "T4" | "T5" | "Q1";

export interface ScreenItem {
	id: string;
	act: ScreenAct;
	template: ScreenTemplate;
	/** 结论句屏标题 */
	title: string;
	summary: string;
	bullets: string[];
	factRefs: string[];
	/** 对应文档模式 H2 锚点（不带 #），或文末自测区锚点 */
	docAnchor: string;
	/** 各模板专属配置：T1 状态机 / T2 级联规则 / T3 归类 / T4 症状侦探 / T5 热点 / Q1 测验 */
	body: Record<string, unknown>;
}

export interface TroubleRow {
	symptom: string;
	cause: string;
	firstStep: string;
	troubleHref?: string;
	factRefs: string[];
}

export interface FaqItem {
	question: string;
	answer: string;
	factRefs: string[];
}

export interface CourseUnit {
	schemaVersion: 1;
	meta: CourseMeta;
	facts: FactItem[];
	quickFacts: QuickFactRow[];
	doc: DocSection[];
	screens: ScreenItem[];
	troubles: TroubleRow[];
	quiz: FaqItem[];
	faq: FaqItem[];
}
