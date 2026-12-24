/** 工作场景定义（13 个场景 + 1 个平台层）——单一数据源。
 *  门户场景卡 / 场景页 / chips / 旧 22 分类 301 映射都读这里。
 *  改一个场景 = 改这里一行；新增场景 = 追加一项并跑 `npm run validate:curation`。 */

export type SceneSlug =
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

export interface SceneDef {
	id: string;
	slug: SceneSlug;
	order: number;
	nameZh: string;
	nameEn: string;
	/** 场景卡一句话（≤18 字） */
	taglineZh: string;
	taglineEn: string;
	/** 场景页 H1 下副题（≤40 字） */
	descZh: string;
	descEn: string;
	subScenes: string[];
	searchTerms: string[];
	/** 是否进场景卡 / chips / 上下场景 */
	inNav: boolean;
	/** 次要场景（弱化样式、末位） */
	isSecondary: boolean;
	/** 平台层（不进场景卡 / chips / 上下场景，只做门户横条 + 独立页） */
	isPlatform: boolean;
	/** 仅用于 2px 左缘标尺、无封面首字块、编号 */
	color: string;
}

export const SCENES: SceneDef[] = [
	{
		id: "S01",
		slug: "writing",
		order: 1,
		nameZh: "写东西 · 做内容",
		nameEn: "Writing & Content",
		taglineZh: "文案、改稿、找选题、写长篇",
		taglineEn: "Copy, rewriting, topics, long-form",
		descZh: "本场景覆盖：写文案、改稿、找选题、写长篇。",
		descEn: "Covers: copywriting, rewriting, topic research and long-form writing.",
		subScenes: ["公众号 / 小红书文案", "风格改稿", "追热点找选题", "小说短剧剧本", "公文材料"],
		searchTerms: ["写文案", "改稿", "写小说", "公文", "小红书文案", "周报"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#ff6b35",
	},
	{
		id: "S02",
		slug: "visual",
		order: 2,
		nameZh: "做图 · 做视频 · 做演示",
		nameEn: "Visual & Media",
		taglineZh: "架构图、信息图、PPT、封面、视频",
		taglineEn: "Diagrams, infographics, slides, covers, video",
		descZh: "本场景覆盖：架构图、信息图、PPT、封面、视频。",
		descEn: "Covers: diagrams, infographics, slides, covers and video.",
		subScenes: ["架构 / 流程图", "PPT / 演示稿", "信息图海报", "界面原型", "视频动画"],
		searchTerms: ["画架构图", "做 PPT", "做海报", "做封面", "做信息图", "剪视频"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#4fa3d1",
	},
	{
		id: "S03",
		slug: "coding",
		order: 3,
		nameZh: "写代码 · 做小工具",
		nameEn: "Coding & Build",
		taglineZh: "一句话到能跑的东西",
		taglineEn: "From one prompt to a working tool",
		descZh: "本场景覆盖：写页面、写脚本、修 bug、做小工具。",
		descEn: "Covers: pages, scripts, bug fixes and small tools.",
		subScenes: ["前端页面", "脚本小工具", "游戏", "代码审查", "子代理并行"],
		searchTerms: ["写代码", "做网页", "写脚本", "做小工具", "修 bug", "做游戏"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#5fc9a3",
	},
	{
		id: "S04",
		slug: "office",
		order: 4,
		nameZh: "处理文档 · 表格 · PDF",
		nameEn: "Docs & Office",
		taglineZh: "Word/Excel/PDF 的转写、清洗、提取",
		taglineEn: "Convert, clean and extract Word, Excel and PDF",
		descZh: "本场景覆盖：Word / Excel / PDF 的转写、清洗与提取。",
		descEn: "Covers: converting, cleaning and extracting Word, Excel and PDF.",
		subScenes: ["表格处理", "文档转写", "PDF 识别", "发票票据", "任务板"],
		searchTerms: ["处理 Excel", "整理表格", "PDF 转文字", "整理发票", "写文档", "报销"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#e0b04a",
	},
	{
		id: "S05",
		slug: "research",
		order: 5,
		nameZh: "查资料 · 做分析",
		nameEn: "Research & Analysis",
		taglineZh: "联网检索、批量阅读、汇总",
		taglineEn: "Search, read a batch, summarize",
		descZh: "本场景覆盖：联网检索、资料整理与数据分析。",
		descEn: "Covers: web search, source review and data analysis.",
		subScenes: ["联网调研", "行业 / 竞品", "数据看板", "读长文论文"],
		searchTerms: ["联网搜索", "查资料", "做调研", "竞品分析", "找论文", "读长文"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#a78bfa",
	},
	{
		id: "S06",
		slug: "automation",
		order: 6,
		nameZh: "让它自己动手",
		nameEn: "Automation & Remote",
		taglineZh: "开浏览器、点网页、按时干活",
		taglineEn: "Drive the browser, click, schedule, run remotely",
		descZh: "本场景覆盖：浏览器操作、网页点击、定时任务与远程控制。",
		descEn: "Covers: browser actions, page clicks, scheduled tasks and remote control.",
		subScenes: ["网页操作填表", "定时任务", "接进聊天", "远程与手机"],
		searchTerms: ["操作浏览器", "自动填表", "定时任务", "手机远程", "接微信", "接飞书"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#f472b6",
	},
	{
		id: "S07",
		slug: "memory",
		order: 7,
		nameZh: "给它装上记忆和知识",
		nameEn: "Memory & Knowledge",
		taglineZh: "记住我的偏好，能查我的资料",
		taglineEn: "Remember preferences, search my own docs",
		descZh: "本场景覆盖：跨会话记忆、偏好保存与个人资料检索。",
		descEn: "Covers: cross-session memory, preference storage and personal document search.",
		subScenes: ["长期记忆", "知识库", "项目上下文", "跨会话摘要"],
		searchTerms: ["长期记忆", "记住项目", "知识库", "查自己的资料", "跨会话"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#38bdf8",
	},
	{
		id: "S08",
		slug: "model",
		order: 8,
		nameZh: "换模型 · 看花费",
		nameEn: "Models & Cost",
		taglineZh: "换个模型跑、看清花了多少",
		taglineEn: "Switch models, see what it costs",
		descZh: "本场景覆盖：换模型跑、用量与花费查看。",
		descEn: "Covers: switching models, checking usage and spend.",
		subScenes: ["模型接入路由", "用量花费", "余额告警", "订阅额度"],
		searchTerms: ["换模型", "接 OpenRouter", "看花费", "查余额", "免费额度", "用量"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#34d399",
	},
	{
		id: "S09",
		slug: "safety",
		order: 9,
		nameZh: "防呆 · 权限 · 装坏能退",
		nameEn: "Guardrails & Recovery",
		taglineZh: "拦住它乱来，装坏了会退",
		taglineEn: "Stop it going rogue; recover when it breaks",
		descZh: "本场景覆盖：权限管控、审批、备份与卸载回滚。",
		descEn: "Covers: permission controls, approvals, backups and uninstall rollback.",
		subScenes: ["防误删误执行", "权限审批", "上下文治理", "卸载回滚"],
		searchTerms: ["防止误删", "权限审批", "装坏回滚", "安全防护", "省 token", "防呆"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#fbbf24",
	},
	{
		id: "S10",
		slug: "fun",
		order: 10,
		nameZh: "好玩 · 界面",
		nameEn: "Fun & UI",
		taglineZh: "宠物、皮肤、壁纸，让终端不那么闷",
		taglineEn: "Pets, skins and wallpapers for your workspace",
		descZh: "本场景覆盖：宠物、皮肤、壁纸（次要场景）。",
		descEn: "Covers: pets, skins and wallpapers (secondary scene).",
		subScenes: ["桌面宠物", "主题皮肤", "壁纸", "小玩具"],
		searchTerms: ["桌宠", "皮肤", "壁纸", "主题", "好玩", "界面美化"],
		inNav: true,
		isSecondary: true,
		isPlatform: false,
		color: "#94a3b8",
	},
	{
		id: "S11",
		slug: "image",
		order: 11,
		nameZh: "看图 · 生图",
		nameEn: "Vision & Images",
		taglineZh: "认图、OCR、截图与聊天里生图",
		taglineEn: "See images, OCR, screenshots, generate pictures",
		descZh: "本场景覆盖：看图问答、OCR、截图还原与在聊天里生成图片。",
		descEn: "Covers: image Q&A, OCR, UI restoration from screenshots and image generation in chat.",
		subScenes: ["看图问答", "OCR 取字", "截图还原界面", "抠图与像素对比", "聊天里生图", "实时看屏"],
		searchTerms: ["看图", "OCR", "识图", "截图", "生图", "画图", "抠图", "看屏幕", "多模态"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#06b6d4",
	},
	{
		id: "S12",
		slug: "learn",
		order: 12,
		nameZh: "学习 · 上手",
		nameEn: "Learn & Onboard",
		taglineZh: "入门路线、手册、练习与调试经验",
		taglineEn: "Starter paths, handbooks, exercises and debugging notes",
		descZh: "本场景覆盖：学 DSH、读手册、做项目练习与查调试经验。",
		descEn: "Covers: learning DSH, handbooks, project exercises and debugging experience.",
		subScenes: ["入门路线", "中文手册", "带做项目", "题库练习", "调试经验库"],
		searchTerms: ["学习", "教程", "手册", "入门", "课程", "练习", "怎么学"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#84cc16",
	},
	{
		id: "S13",
		slug: "radar",
		order: 13,
		nameZh: "刷内容 · 追资讯",
		nameEn: "Feeds & Radar",
		taglineZh: "全网内容流、B 站日报、抖音与 RSS",
		taglineEn: "Content feeds, Bilibili/Douyin digests and RSS",
		descZh: "本场景覆盖：跨平台内容订阅、B 站与抖音日报、RSS 伴读和 AI 新词雷达。",
		descEn: "Covers: cross-platform content feeds, Bilibili/Douyin digests, RSS reading and an AI term radar.",
		subScenes: ["跨平台内容订阅", "B 站日报", "抖音观看日报", "RSS 伴读", "AI 新词雷达"],
		searchTerms: ["刷B站", "看B站", "抖音", "RSS", "热点", "资讯", "日报", "新词"],
		inNav: true,
		isSecondary: false,
		isPlatform: false,
		color: "#e879f9",
	},
	{
		id: "P01",
		slug: "entry",
		order: 14,
		nameZh: "入口与分发",
		nameEn: "Entry & Distribution",
		taglineZh: "先选个壳：客户端 / 市场 / 合集",
		taglineEn: "Pick your shell: client, market or collection",
		descZh: "平台层：按使用形态划分的入口——桌面客户端 / 插件市场 / 合集（非工作场景）。",
		descEn: "Platform layer: entries grouped by how you run DSH — desktop client, plugin market, collections (not a work scene).",
		subScenes: ["桌面客户端", "TUI", "浏览器版", "手机端", "市场合集"],
		searchTerms: ["桌面客户端", "TUI", "网页版", "手机访问", "插件市场", "客户端"],
		inNav: false,
		isSecondary: false,
		isPlatform: true,
		color: "#64748b",
	},
];

export const SCENE_BY_SLUG: Record<string, SceneDef> = Object.fromEntries(SCENES.map((s) => [s.slug, s]));

/** 场景卡 / chips / 上下场景环：S01–S10（不含平台层） */
export const NAV_SCENES: SceneDef[] = SCENES.filter((s) => s.inNav).sort((a, b) => a.order - b.order);

export function getScene(slug: string | undefined | null): SceneDef | null {
	if (!slug) return null;
	return SCENE_BY_SLUG[slug] ?? null;
}

/** 旧 22 分类 → 场景（22 条 `/category/*` 301 的目标；`other` 无主场景 → 门户） */
export const CATEGORY_TO_SCENE: Record<string, SceneSlug | ""> = {
	"session-context": "memory",
	"memory-knowledge": "memory",
	"dev-workflow": "coding",
	"subagent-multi": "coding",
	"preset-prompt": "writing",
	"docs-writing": "writing",
	"vision-media": "visual",
	"model-routing": "model",
	"usage-cost": "model",
	"approval-security": "safety",
	"runtime-inject": "safety",
	"migrate-compat": "safety",
	"search-web": "research",
	"data-analysis": "research",
	"learn-tutorial": "learn",
	productivity: "office",
	"notify-remote": "automation",
	"ui-theme": "fun",
	"pet-fun": "fun",
	"client-launcher": "entry",
	"market-collection": "entry",
	other: "",
};

/** 门户场景卡 / 场景页 / chips 的站内路径（调用方拼 locale 前缀与尾斜杠） */
export function scenePath(slug: SceneSlug): string {
	return `plugins/scene/${slug}/`;
}

export function sceneAnchor(slug: SceneSlug): string {
	const s = SCENE_BY_SLUG[slug];
	return s ? `s${String(s.order).padStart(2, "0")}` : "";
}

/** 场景名禁用词（validate-curation 与文案评审共用） */
export const BANNED_SCENE_WORDS = [
	"会话", "上下文", "运行时", "注入", "编排", "子代理", "模型路由", "RAG", "Agent", "Prompt", "Token",
	"Skill", "MCP", "Harness", "引擎", "框架", "评测", "审计", "最热", "官方", "TOP",
];
