/**
 * DSH 专题常驻栏目 SSOT（6 栏目矩阵：release / hot / evidence / field / play / archive）。
 * 说明：本文件保持自包含（不 import 本地模块），便于 Node 脚本直接加载做校验。
 */

export type ColumnSlug = "release" | "hot" | "evidence" | "field" | "play" | "archive";

export interface ColumnDef {
	slug: ColumnSlug;
	name: string;
	shortTag: string;
	scope: string;
	cadence: string;
	hubHref: string;
	hubLabel: string;
}

export const COLUMNS: ColumnDef[] = [
	{
		slug: "release",
		name: "版本与升级",
		shortTag: "RELEASE",
		scope: "官方 Release 条目梳理、接口变更与插件生态关联、升级前后核对与版本时间线。",
		cadence: "随官方发版更新",
		hubHref: "/releases/",
		hubLabel: "查看版本动态",
	},
	{
		slug: "hot",
		name: "热点话题",
		shortTag: "HOT",
		scope: "DeepSeek Harness 官方仓库与社区近期讨论集中的话题：版本升级反馈、功能诉求与使用问题，按时间与热度整理各方说法和已确认的信息。",
		cadence: "每周日汇总",
		hubHref: "/blog/?column=hot",
		hubLabel: "查看热点话题",
	},
	{
		slug: "evidence",
		name: "实测与证据",
		shortTag: "EVIDENCE",
		scope: "L1 评测现场记实、卸载残留清点、L0/L0+ 规则说明与包身份核查。",
		cadence: "随评测报告更新",
		hubHref: "/evaluation/",
		hubLabel: "查看评测方法",
	},
	{
		slug: "field",
		name: "排错现场",
		shortTag: "FIELD",
		scope: "具体报错指纹的排查链、桌面端与终端启动故障记录、修复版本核对。",
		cadence: "有真实报错样本时更新",
		hubHref: "/troubleshooting/",
		hubLabel: "查看排错手册",
	},
	{
		slug: "play",
		name: "玩法实验",
		shortTag: "PLAY",
		scope: "具体工作流场景的组合路线、操作步骤、权限边界与实跑状态标注。",
		cadence: "双周更新",
		hubHref: "/play/",
		hubLabel: "进入玩法专栏",
	},
	{
		slug: "archive",
		name: "资料编年",
		shortTag: "ARCHIVE",
		scope: "可逐句核对来源的访谈与语录整理、人物与开源脉络、机制术语来龙去脉。",
		cadence: "按需收录",
		hubHref: "/dsharness-guide/reference/glossary/",
		hubLabel: "查看术语表",
	},
];

export const COLUMN_MAP: Record<string, ColumnDef> = Object.fromEntries(COLUMNS.map((c) => [c.slug, c]));

export function isColumnSlug(v: unknown): v is ColumnSlug {
	return typeof v === "string" && Object.prototype.hasOwnProperty.call(COLUMN_MAP, v);
}

/** 证据级别（决定详情页徽章与未实跑黄条） */
export const EVIDENCE_LEVELS = {
	official: { label: "官方条目整理", isWarning: false },
	tested: { label: "本站实跑记录", isWarning: false },
	mixed: { label: "官方与实跑对照", isWarning: false },
	compiled: { label: "汇编整理 · 非实测", isWarning: true },
} as const;

export type EvidenceLevel = keyof typeof EVIDENCE_LEVELS;

/**
 * TRACE-DSH 专栏（策展专区配置，独立于常驻栏目 ColumnSlug 与专题 Hub）。
 * 口径：L0 只以「工具卡」身份归入本专栏，不占常驻栏目席位，也不注册为专题 Hub。
 */
export const TRACE_SPECIAL_COLUMN = {
	slug: "trace-dsh",
	name: "TRACE-DSH",
	label: "TRACE-DSH 专栏",
	anchorId: "trace-dsh-col",
	topicSlugs: ["plugin-security-and-residue", "trace-dsh-lab-notes"],
	explainerSlug: "trace-dsh-five-dimensions-20-items",
	methodHref: "/evaluation/",
} as const;
