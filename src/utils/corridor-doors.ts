/**
 * 阅读走廊的「门」—— 对齐线上站 agidsh.com 已定好的栏目分类。
 *
 * 线上站是按页面分成两套栏目的（2026-12-11 实测）：
 *   /blog/     本站动态 7 · 插件推荐 106 · 学习笔记 66        （合计 179）
 *   /ai-news/  AI Agents 31 · Open Source/Weights 23 · Tutorials 42
 *              Voice AI 14 · Robotics 32 · Policy/Research 82  （合计 224）
 * 每篇文章还带一个更细的话题 badge（原生插件、飙升榜、Deep Dive、AI Explained…）。
 *
 * 本地下的是同一批稿子（中英各 378 篇，与线上 179+224 对得上），
 * 所以分类不该重新发明：**按标题匹配线上 badge，再按 badge 归入栏目**。
 * 抓取脚本见 D:/work/AGIDSH/_parse_online.py，产出 online_cats.json。
 *
 * 归不进去的（本地有、线上没有的少数稿子）才退回关键词判断，
 * 最后落到「笔记」——它是走廊的杂物间，也是真正散稿的家。
 */

export type DoorKey =
	| "site"
	| "plugins"
	| "notes"
	| "agents"
	| "open-source"
	| "tutorials"
	| "voice"
	| "robotics"
	| "policy";

export interface DoorDef {
	key: DoorKey;
	en: string;
	zh: string;
	tone: "lime" | "pink" | "cyan" | "orange" | "ink";
	/** 门板上的小字标识：五色不够分九扇门，靠这一行字母把同色的门分开 */
	code: string;
	/** 线上站归属来源：blog 侧还是 ai-news 侧 */
	source: "blog" | "news";
}

/** 顺序 = 走廊里门的排布顺序，沿用用户给的那条路径。 */
export const DOORS: DoorDef[] = [
	{
		key: "site",
		en: "Site Updates",
		zh: "本站动态",
		tone: "ink",
		code: "SIT",
		source: "blog",
	},
	{
		key: "plugins",
		en: "Plugin Picks",
		zh: "插件推荐",
		tone: "lime",
		code: "PLG",
		source: "blog",
	},
	{
		key: "notes",
		en: "Study Notes",
		zh: "学习笔记",
		tone: "orange",
		code: "NOT",
		source: "blog",
	},
	{
		key: "agents",
		en: "AI Agents",
		zh: "AI Agents",
		tone: "lime",
		code: "AGT",
		source: "news",
	},
	{
		key: "open-source",
		en: "Open Source / Weights",
		zh: "开源权重",
		tone: "cyan",
		code: "OSW",
		source: "news",
	},
	{
		key: "tutorials",
		en: "Tutorials",
		zh: "教程",
		tone: "pink",
		code: "TUT",
		source: "news",
	},
	{
		key: "voice",
		en: "Voice AI",
		zh: "语音",
		tone: "orange",
		code: "VOI",
		source: "news",
	},
	{
		key: "robotics",
		en: "Robotics",
		zh: "机器人",
		tone: "ink",
		code: "ROB",
		source: "news",
	},
	{
		key: "policy",
		en: "Policy, Research & Industry",
		zh: "政策·研究·产业",
		tone: "cyan",
		code: "POL",
		source: "news",
	},
];

export const DOOR_BY_KEY: Record<string, DoorDef> = Object.fromEntries(
	DOORS.map((d) => [d.key, d]),
);

/**
 * 线上站已定好的栏目归属表。
 *
 * 由 D:/work/AGIDSH/sync_corridor_cats.py 抓取并生成：
 * 它读线上 /blog/ 与 /ai-news/ 里每张卡片所在的 section，得到
 * { "blog_posts/<slug>": ["plugins"], ... }。
 *
 * 值是数组而不是字符串：线上有 27 篇稿子同时挂在多个栏目下，
 * 走廊照此让同一篇在多个房间都能读到 —— 这是线上既有的编排，不是重复。
 *
 * 表更新后无需重跑构建逻辑，改了 JSON 重新 build 即可。
 */
import CORRIDOR_CATS from "../data/corridor-cats.json";

const CATS = CORRIDOR_CATS as Record<string, string[]>;

/** 一篇内容所属的门（可能多个）。查不到时返回空数组。 */
export function doorsOf(collection: string, slug: string): DoorKey[] {
	const hit = CATS[`${collection}/${slug}`];
	return Array.isArray(hit) ? (hit as DoorKey[]) : [];
}

/**
 * 兜底：线上没有对应记录的极少数条目（目前只有 2 条空标题占位）。
 * 用标题关键词给个大致归属，判断不出来就放学习笔记。
 */
export function doorOfTitle(title: string, excerpt = ""): DoorKey {
	const hay = `${title} ${excerpt}`.toLowerCase();
	if (/本站|改版|索引文件|站点/.test(hay)) return "site";
	if (/插件|plugin|值不值得装/.test(hay)) return "plugins";
	if (/语音|全双工|转录|转写|\btts\b|whisper|语音合成/.test(hay)) return "voice";
	if (/人形|机械臂|巡检|具身|真机|遥操作|双足/i.test(hay)) return "robotics";
	if (/开放权重|开源|权重|自托管|qwen|deepseek|llama/.test(hay)) return "open-source";
	if (/监管|政策|法规|估值|融资|法案|欧盟/.test(hay)) return "policy";
	if (/智能体|\bagent|claude code|codex|\bmcp\b|工具调用/.test(hay)) return "agents";
	if (/教程|上手|入门|零基础|新手/.test(hay)) return "tutorials";
	return "notes";
}

/**
 * 站点统计数字（走廊入口牌上的读数 + 「本站动态」房间的侧栏）。
 *
 * 只做展示用的真实数字，不承担分类职责 —— 分类一律以线上站栏目为准，
 * 「本站动态」那 7 篇（飙升榜、周更汇总、市场体量）在本地库里都有正文。
 */
export interface SiteStat {
	labelZh: string;
	labelEn: string;
	value: string;
}

export function siteStats(stats: {
	plugins: number;
	authors: number;
	reads: number;
	stars: number;
	latest: string;
}): SiteStat[] {
	const n = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return [
		{
			labelZh: "插件收录",
			labelEn: "Plugins indexed",
			value: n(stats.plugins),
		},
		{
			labelZh: "作者档案",
			labelEn: "Author profiles",
			value: n(stats.authors),
		},
		{
			labelZh: "累计星标",
			labelEn: "Stars counted",
			value: n(stats.stars),
		},
		{
			labelZh: "走廊藏书",
			labelEn: "Reads in the corridor",
			value: n(stats.reads),
		},
		{
			labelZh: "最近一次更新",
			labelEn: "Last update",
			value: stats.latest,
		},
	];
}
