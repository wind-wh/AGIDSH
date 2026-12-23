/** 工作场景定义（10 个场景 + 1 个平台层）——单一数据源。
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
	| "entry";

export interface SceneVerdict {
	/** 指向的精选 slug（整行可点） */
	slug: string;
	zh: string;
	en: string;
}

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
	verdicts: SceneVerdict[];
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
		descZh: "写文案、改稿、找选题、写长篇的人，先从这里挑 1–2 个。",
		descEn: "For copywriting, rewriting, topic research and long-form writing — pick one or two here first.",
		subScenes: ["公众号 / 小红书文案", "风格改稿", "追热点找选题", "小说短剧剧本", "公文材料"],
		searchTerms: ["写文案", "改稿", "写小说", "公文", "小红书文案", "周报"],
		verdicts: [
			{ slug: "alchaincyf-nuwa-skill", zh: "只写公众号 / 小红书文案 → 先装 nuwa-skill（实测 3.7）", en: "Writing social posts? Start with nuwa-skill (tested 3.7)" },
			{ slug: "linhut-gongwen-skill", zh: "要写公文、体制内材料 → gongwen-skill", en: "Official documents and institutional writing? gongwen-skill" },
			{ slug: "zenstory-ai-oh-story-dsh", zh: "写长篇网文、短剧 → oh-story-dsh", en: "Long-form fiction or scripts? oh-story-dsh" },
		],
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
		descZh: "要做图、出稿、做演示的人，先从这里挑 1–2 个。",
		descEn: "For diagrams, visual deliverables and slide decks — pick one or two here first.",
		subScenes: ["架构 / 流程图", "PPT / 演示稿", "信息图海报", "界面原型", "视频动画"],
		searchTerms: ["画架构图", "做 PPT", "做海报", "做封面", "做信息图", "剪视频"],
		verdicts: [
			{ slug: "tt-a1i-archify", zh: "要画架构图、流程图 → archify（实测 3.9）", en: "Architecture or flow diagrams? archify (tested 3.9)" },
			{ slug: "alchaincyf-huashu-design", zh: "要出网页原型、海报、PPT → huashu-design（实测 3.6）", en: "Prototypes, posters or PPT? huashu-design (tested 3.6)" },
			{ slug: "zseven-w-openpencil", zh: "要动手改矢量稿 → openpencil", en: "Editing vector files? openpencil" },
		],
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
		descZh: "写页面、做脚本、修 bug、做小工具的人，先从这里挑 1–2 个。",
		descEn: "For pages, scripts, bug fixes and small tools — pick one or two here first.",
		subScenes: ["前端页面", "脚本小工具", "游戏", "代码审查", "子代理并行"],
		searchTerms: ["写代码", "做网页", "写脚本", "做小工具", "修 bug", "做游戏"],
		verdicts: [
			{ slug: "bowenliang123-dsh-context", zh: "长会话怕爆上下文 → dsh-context", en: "Long sessions blowing up context? dsh-context" },
			{ slug: "fei-craft-ds-bot", zh: "想让多个机器人分工干活 → DS-Bot", en: "Want several bots sharing work? DS-Bot" },
			{ slug: "tencentcloudbase-cloudbase-ai-toolkit", zh: "要给项目接数据库与登录 → CloudBase-AI-Toolkit", en: "Need a backend for your app? CloudBase-AI-Toolkit" },
		],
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
		descZh: "天天和表格、文档、PDF 打交道的人，先从这里挑 1–2 个。",
		descEn: "For spreadsheets, documents and PDFs — pick one or two here first.",
		subScenes: ["表格处理", "文档转写", "PDF 识别", "发票票据", "任务板"],
		searchTerms: ["处理 Excel", "整理表格", "PDF 转文字", "整理发票", "写文档", "报销"],
		verdicts: [
			{ slug: "dream-num-dsh-univer-office", zh: "要顺手改表格 / 文档 → dsh-univer-office", en: "Editing sheets or docs inline? dsh-univer-office" },
			{ slug: "alchaincyf-huashu-excel", zh: "要清洗、对账 Excel → huashu-excel", en: "Cleaning or reconciling Excel? huashu-excel" },
			{ slug: "ethanyoq-invoice-downloader", zh: "每月报销整理发票 → Invoice-Downloader", en: "Monthly invoice chores? Invoice-Downloader" },
		],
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
		taglineZh: "联网找、读一堆、给结论",
		taglineEn: "Search, read a pile, get a conclusion",
		descZh: "要查资料、做调研、写分析的人，先从这里挑 1–2 个。",
		descEn: "For research, competitive scans and analysis — pick one or two here first.",
		subScenes: ["联网调研", "行业 / 竞品", "数据看板", "读长文论文"],
		searchTerms: ["联网搜索", "查资料", "做调研", "竞品分析", "找论文", "读长文"],
		verdicts: [
			{ slug: "mvanhorn-last30days-skill", zh: "追海外热点 → last30days-skill（实测 3.8）", en: "Global topics? last30days-skill (tested 3.8)" },
			{ slug: "jesseovo-last30days-skill-cn", zh: "看中文平台风向 → last30days-skill-cn", en: "Chinese platforms? last30days-skill-cn" },
			{ slug: "liustack-modsearch", zh: "模型不能联网 → modsearch", en: "Model can't browse? modsearch" },
		],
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
		descZh: "想让 AI 真的动手干活、不在电脑前也能用的人，先从这里挑 1–2 个。",
		descEn: "For browser actions, scheduled work and remote control — pick one or two here first.",
		subScenes: ["网页操作填表", "定时任务", "接进聊天", "远程与手机"],
		searchTerms: ["操作浏览器", "自动填表", "定时任务", "手机远程", "接微信", "接飞书"],
		verdicts: [
			{ slug: "tencent-browserskill", zh: "要 AI 帮你点网页 → BrowserSkill（实测 3.8）", en: "AI driving your browser? BrowserSkill (tested 3.8)" },
			{ slug: "xmanrui-dsh-im", zh: "想用手机在聊天里派活 → dsh-im", en: "Assign tasks from chat? dsh-im" },
			{ slug: "kunkundi-crossdesk", zh: "想远程连回电脑 → crossdesk", en: "Remote back to your PC? crossdesk" },
		],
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
		descZh: "不想每次从头解释、想让 AI 记住项目和资料的人，先从这里挑 1–2 个。",
		descEn: "For long-term memory and personal knowledge — pick one or two here first.",
		subScenes: ["长期记忆", "知识库", "项目上下文", "跨会话摘要"],
		searchTerms: ["长期记忆", "记住项目", "知识库", "查自己的资料", "跨会话"],
		verdicts: [
			{ slug: "rohitg00-agentmemory", zh: "跨会话记住项目 → agentmemory（实测 3.6）", en: "Remember projects across sessions? agentmemory (tested 3.6)" },
			{ slug: "evermind-ai-everos", zh: "数据要放本地 → EverOS", en: "Keep data local? EverOS" },
			{ slug: "tencent-weknora", zh: "文档多、要搭知识库 → WeKnora（先看代价）", en: "Big document pile? WeKnora (read the cost first)" },
		],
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
		descZh: "想换模型跑、想看清用量与花费的人，先从这里挑 1–2 个。",
		descEn: "For switching models and watching spend — pick one or two here first.",
		subScenes: ["模型接入路由", "用量花费", "余额告警", "订阅额度"],
		searchTerms: ["换模型", "接 OpenRouter", "看花费", "查余额", "免费额度", "用量"],
		verdicts: [
			{ slug: "ebony-vinyl-dsh-our-free-model", zh: "想零成本先试模型 → dsh-our-free-model（实测 3.6）", en: "Try models at zero cost? dsh-our-free-model (tested 3.6)" },
			{ slug: "superdesigndev-treg", zh: "想一个入口调多家模型 → treg", en: "One gateway for many models? treg" },
			{ slug: "dingminhua-dsh-connect-workbuddy", zh: "本机装了 WorkBuddy → dsh-connect-workbuddy", en: "WorkBuddy installed locally? dsh-connect-workbuddy" },
		],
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
		descZh: "怕 AI 乱删乱改、怕装坏退不干净的人，先从这里挑 1–2 个。",
		descEn: "For guardrails, approvals and clean rollback — pick one or two here first.",
		subScenes: ["防误删误执行", "权限审批", "上下文治理", "卸载回滚"],
		searchTerms: ["防止误删", "权限审批", "装坏回滚", "安全防护", "省 token", "防呆"],
		verdicts: [
			{ slug: "lennney-stop-that-shit", zh: "怕代理乱造东西、乱扩范围 → stop-that-shit", en: "Agent overstepping? stop-that-shit" },
			{ slug: "kenryu42-cc-safety-net", zh: "怕误删文件、乱推代码 → cc-safety-net", en: "Fear of destructive commands? cc-safety-net" },
			{ slug: "oceanbase-powercontext", zh: "token 账单高 → powercontext", en: "High token bill? powercontext" },
		],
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
		descZh: "想让工作界面不那么闷的人——次要场景，排在最后。",
		descEn: "For a workspace that feels less dull — secondary scene, listed last.",
		subScenes: ["桌面宠物", "主题皮肤", "壁纸", "小玩具"],
		searchTerms: ["桌宠", "皮肤", "壁纸", "主题", "好玩", "界面美化"],
		verdicts: [
			{ slug: "elysia395-dsh-wallpaper-engine", zh: "想把动态壁纸搬进界面 → dsh-wallpaper-engine", en: "Live wallpapers in your workspace? dsh-wallpaper-engine" },
			{ slug: "pc2005-cloud-dsh-pet", zh: "想养一只桌宠 → dsh-pet", en: "Want a desktop pet? dsh-pet" },
			{ slug: "small-tailqwq-dsh-deep-whale", zh: "想换鲸鱼娘皮肤 → dsh-deep-whale", en: "Whale-girl skin? dsh-deep-whale" },
		],
		inNav: true,
		isSecondary: true,
		isPlatform: false,
		color: "#94a3b8",
	},
	{
		id: "P01",
		slug: "entry",
		order: 11,
		nameZh: "入口与分发",
		nameEn: "Entry & Distribution",
		taglineZh: "先选个壳：客户端 / 市场 / 合集",
		taglineEn: "Pick your shell: client, market or collection",
		descZh: "平台层 · 不是工作场景：先选一个用 DSH 的壳，再谈装什么。",
		descEn: "Platform layer, not a work scene: pick the shell you run DSH in first.",
		subScenes: ["桌面客户端", "TUI", "浏览器版", "手机端", "市场合集"],
		searchTerms: ["桌面客户端", "TUI", "网页版", "手机访问", "插件市场", "客户端"],
		verdicts: [
			{ slug: "dsh-market-dsh-market", zh: "想在界面里找插件 → dsh-market（实测 3.5）", en: "Browse plugins in a UI? dsh-market (tested 3.5)" },
			{ slug: "anywhere-labs-dsh-desktop", zh: "不想开终端 → dsh-desktop（实测 3.6）", en: "Avoid the terminal? dsh-desktop (tested 3.6)" },
			{ slug: "zhu1090093659-dsh-web", zh: "想用浏览器访问 → dsh-web（实测 3.8）", en: "Browser access? dsh-web (tested 3.8)" },
		],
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
	"learn-tutorial": "research",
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
