/** 精选池（编辑判断的唯一数据源）。
 *
 *  改一张卡 = 改这里一条 + 跑一次 build（`npm run validate:curation` 先校验）。
 *  - status: "curated"   = 已发布（门户 / 场景页 / 详情页精选分支 / sitemap 都只认它）
 *  - status: "candidate" = 候补（P1，待读完 L0 reasons 并补文案后转 curated）
 *  - status: "excluded"  = 排除（黑名单；见 EXCLUDED）
 *  P0 上线 57 条 curated；P1 的 15 条为 candidate（R-26b 转正后自动进页面与 sitemap）。
 *  计数一律由 status=curated 派生，不要在页面写死「72」。
 */
import type { SceneSlug } from "./scenes";

export type CurationStatus = "curated" | "candidate" | "excluded";
export type CurationBatch = "p0" | "p1";
export type CurationSource = "l1" | "picks" | "star-scan" | "reader" | "editor";

export interface CurationFlags {
	newStar?: boolean;
	/** 旧 picks 的场景包 key：writing / design / memory / automation / remote */
	scenePack?: string;
}

export interface CurationItem {
	slug: string;
	primaryScene: SceneSlug;
	secondaryScenes?: SceneSlug[];
	status: CurationStatus;
	batch?: CurationBatch;
	/** 同场景内唯一整数，越小越前（编辑序） */
	weight?: number;
	oneLinerZh?: string;
	oneLinerEn?: string;
	maxCostZh?: string;
	flags?: CurationFlags;
	nominatedBy: CurationSource;
	curatedAt?: string;
	curatedBy?: string;
	note?: string;
	excludedReason?: string;
}

export const CURATION_META = {
	/** 本轮复核日期（卡片「复核日」取它；90 天后显示待复核） */
	reviewedAt: "2026-12-23",
	reviewedBy: "华哥 · AGIDSH",
	recheckDays: 90,
	/** 默认语料版本（详情页/卡片「适用版本」） */
	appliesTo: "dsh 0.3.x",
};

const BY = CURATION_META.reviewedBy;
const AT = CURATION_META.reviewedAt;
const AT2 = "2026-12-24";

/** 已发布（P0 57） */
export const CURATED: CurationItem[] = [
	// ───────────── S01 写东西 · 做内容（5） ─────────────
	{
		slug: "alchaincyf-nuwa-skill",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 1,
		oneLinerZh: "把一个人的写法与思路蒸馏成可调用技能",
		maxCostZh: "要先喂大量语料，效果随素材质量波动",
		flags: { scenePack: "writing" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "zenstory-ai-oh-story-dsh",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "在可视化工作台里写网文、短剧与剧本",
		
		
		maxCostZh: "工作台功能多，首次上手要花时间摸索",
		flags: { scenePack: "writing" },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "roland0511-dsh-marktext",
		primaryScene: "writing",
		secondaryScenes: ["office"],
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "在侧边栏里所见即所得地改 Markdown",
		
		
		maxCostZh: "只管编辑，排版与导出仍要另找工具",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "openartifactsai-open-artifacts",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "把对话产出的文档存成本地文件再改",
		
		
		maxCostZh: "文件存在本地，换设备要自己同步",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "linhut-gongwen-skill",
		primaryScene: "writing",
		secondaryScenes: ["office"],
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "按国标格式写公文、查格式、出修订稿",
		
		
		maxCostZh: "格式偏公文，写创意内容用不上",
		flags: { scenePack: "writing" },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S02 做图 · 做视频 · 做演示（5） ─────────────
	{
		slug: "tt-a1i-archify",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "一句话生成可交互的架构图与流程图",
		
		
		maxCostZh: "产出是网页，导出静态图要另处理",
		flags: { scenePack: "design" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "alchaincyf-huashu-design",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "一句话拿到网页原型、海报或可编辑 PPT",
		
		
		maxCostZh: "L0 有警告：脚本会动态执行代码",
		flags: { scenePack: "design" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "zseven-w-openpencil",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "用 AI 改矢量设计稿，支持多代理并行",
		
		
		maxCostZh: "L0 有警告：包内含二进制可执行文件",
		flags: { newStar: true },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "nexu-io-openmotion",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "把参考视频转成可编辑的动效工程",
		
		
		maxCostZh: "渲染吃配置，复杂动效要等",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "sunchaokun-ppt-design-skill",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "按像素级控制做可编辑的 PPT 演示稿",
		
		
		maxCostZh: "偏设计向，写内容与讲稿仍要自己来",
		flags: { newStar: true },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S03 写代码 · 做小工具（5） ─────────────
	{
		slug: "bowenliang123-dsh-context",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "看清上下文装了什么，再动手精简",
		
		
		maxCostZh: "只负责看清与整理，不替你写代码",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "tencentcloudbase-cloudbase-ai-toolkit",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "给 AI 项目接上数据库、登录与云函数",
		
		
		maxCostZh: "要开通腾讯云 CloudBase，可能产生费用",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "fei-craft-ds-bot",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "让多个常驻机器人在群里分工干活",
		
		
		maxCostZh: "L0 有警告：会读本机敏感路径，多实例吃资源",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "foryourhealth111-pixel-vibe-skills",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "按任务自动挑技能、串成工作流",
		
		
		maxCostZh: "路由靠规则与模型判断，偶尔会挑错",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "omdsh-dev-dsh-better-sidebar",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "把文件、终端、Git 面板收进右侧边栏",
		
		
		maxCostZh: "L0 有警告：会访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S04 处理文档 · 表格 · PDF（5） ─────────────
	{
		slug: "dream-num-dsh-univer-office",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "在 DSH 里直接打开并编辑表格与文档",
		
		
		maxCostZh: "复杂公式与样式支持不如桌面 Office",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "alchaincyf-huashu-excel",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "把脏表格体检、清洗、对账再做分析",
		
		
		maxCostZh: "依赖 openpyxl，需装 Python",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "ethanyoq-invoice-downloader",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "从邮箱收发票、识别归档并生成汇总表",
		
		
		maxCostZh: "要授权读取邮箱，识别偶尔需人工校正",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "t-auto-dsh-ops",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "用底层操作命令减少重复步骤与 token",
		
		
		maxCostZh: "L0 有警告：会访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "chuspeeism-dashi-taskboard",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "把任务列成看板，贴在 DSH 旁边盯进度",
		
		
		maxCostZh: "L0 有警告：读敏感路径并动态执行",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S05 查资料 · 做分析（6） ─────────────
	{
		slug: "mvanhorn-last30days-skill",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "扫近 30 天全网讨论，找选题与风向",
		
		
		maxCostZh: "主要覆盖海外平台，国内信息偏少",
		flags: { scenePack: "writing" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "jesseovo-last30days-skill-cn",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "扫中文八平台近 30 天讨论，附来源",
		
		
		maxCostZh: "抓取依赖公开页面，平台改版可能失效",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "liustack-modsearch",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "给不能联网的模型接上网页与 X 搜索",
		
		
		maxCostZh: "搜索质量受上游源影响，需自备账号",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "dddmuc-dsh-free-search",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "免 Key 的网页搜索，接 DuckDuckGo",
		
		
		maxCostZh: "走公共接口，可能限流或结果不稳",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "walkinglabs-learn-harness-engineering",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "从 0 到 1 学 Harness 工程入门",
		
		
		maxCostZh: "是教程资源，不会直接给你可装的能力",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "yogsoth-ai-de-anthropocentric-research-engine",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		
		weight: 6,
		oneLinerZh: "给定方向自动做文献综述、找研究空白",
		
		
		maxCostZh: "流程偏学术，跑完一轮要等较久",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S06 让它自己动手（5） ─────────────
	{
		slug: "tencent-browserskill",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "让 AI 直接操作你已登录的真实浏览器",
		
		
		maxCostZh: "L0 有警告：含安装脚本与远程管道执行",
		flags: { scenePack: "automation" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "xmanrui-dsh-im",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "在飞书、微信等聊天里给 DSH 下任务",
		
		
		maxCostZh: "要配置机器人凭据，消息会经过第三方",
		flags: { scenePack: "remote" },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "kunkundi-crossdesk",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "用浏览器或手机远程连回这台电脑",
		
		
		maxCostZh: "L0 有警告：含 6 个二进制可执行文件",
		flags: { newStar: true },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "tencent-connect-dsh-qqbot",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "把 QQ 机器人接进 DSH，在 QQ 里派活",
		
		
		maxCostZh: "要在 QQ 开放平台注册机器人并过审",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "hsiangnianian-dsh-auto-continue",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "网络断了自动替你发「继续」接着跑",
		
		
		maxCostZh: "只处理中断续跑，不解决断网本身",
		flags: { scenePack: "automation" },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S07 给它装上记忆和知识（5） ─────────────
	{
		slug: "rohitg00-agentmemory",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "给 AI 装长期记忆，记住项目约定与决策",
		
		
		maxCostZh: "记忆要花时间写入，检索质量看习惯",
		flags: { scenePack: "memory" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "evermind-ai-everos",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "给代理装一层本地优先的可移植记忆",
		
		
		maxCostZh: "要自己接模型与整理记忆文件",
		flags: { newStar: true },
		nominatedBy: "picks",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "memtensor-memos",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "会自我演化的记忆系统，跨任务复用经验",
		
		
		maxCostZh: "架构较重，部署与调参要花时间",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "plastic-labs-honcho",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "给自建代理加一层有状态记忆库",
		
		
		maxCostZh: "偏开发库，要自己写代码接入",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "tencent-weknora",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "把文档变成可检索问答的知识库平台",
		
		
		maxCostZh: "L0 有警告：读敏感路径、改配置、远程脚本",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S08 换模型 · 看花费（5） ─────────────
	{
		slug: "ebony-vinyl-dsh-our-free-model",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "不填 API Key 就能用一批前沿模型",
		
		
		maxCostZh: "L0 有警告：额度不稳定，可能随时失效",
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "superdesigndev-treg",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "给代理工具接 OpenRouter，切换多家模型",
		
		
		maxCostZh: "要自备 OpenRouter Key，按量计费",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "dingminhua-dsh-connect-workbuddy",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "把本机 WorkBuddy 模型接进 DSH",
		
		
		maxCostZh: "依赖本机登录态，换机或掉登录会失效",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "meteornox-deepseek-balance-whale-widget",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "在界面角落挂只小鲸鱼盯账户余额",
		
		
		maxCostZh: "只是显示余额，不帮你省额度",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "xdtrees-dsh-xdpool",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "把多家免费额度聚成一个模型池",
		
		
		maxCostZh: "多账号池化，条款与稳定性风险高",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S09 防呆 · 权限 · 装坏能退（5） ─────────────
	{
		slug: "lennney-stop-that-shit",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "拦住代理乱造哈希、乱扩任务范围",
		
		
		maxCostZh: "偏 Codex / GPT 场景，其他宿主一般",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "kenryu42-cc-safety-net",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "执行前拦下删库、强推等危险命令",
		
		
		maxCostZh: "靠规则拦截，绕过写法仍可能漏",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "oceanbase-powercontext",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "压缩上下文，省下 25%–90% token",
		
		
		maxCostZh: "压缩可能丢细节，重要内容要复核",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "ganyuanran-aegis",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "给代理立基线、验证据、查架构漂移",
		
		
		maxCostZh: "要先建基线，初期配置要花时间",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "sandbaseai-sandbase-harness",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "带沙箱、审计与回放的开源代理运行时",
		
		
		maxCostZh: "是独立运行时，接入与迁移有成本",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── S10 好玩 · 界面（5，次要） ─────────────
	{
		slug: "elysia395-dsh-wallpaper-engine",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "把动态壁纸搬进 DSH 界面",
		
		
		maxCostZh: "实时渲染吃显卡，低配机可能卡顿",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "pc2005-cloud-dsh-pet",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "给 DSH 领养一只会动的桌面宠物",
		
		
		maxCostZh: "常驻后台，会占一点内存与注意力",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "crafter-station-petdex",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "像图鉴一样挑宠物，换着花样养",
		
		
		maxCostZh: "主要是素材库，要配合宿主使用",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "small-tailqwq-dsh-deep-whale",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "把界面换成鲸鱼娘主题皮肤",
		
		
		maxCostZh: "许可未声明；只改外观不改功能",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "openpetshq-openpets",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "搭一个本地优先的桌宠平台",
		
		
		maxCostZh: "平台向，要自己挑宠物与配环境",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},

	// ───────────── P01 入口与分发（平台层，6） ─────────────
	{
		slug: "dsh-market-dsh-market",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 1,
		oneLinerZh: "在 DSH 里逛插件市场，搜完一键装",
		
		
		maxCostZh: "L0 有警告：会访问本机敏感路径",
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "anywhere-labs-dsh-desktop",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 2,
		oneLinerZh: "不想开终端，用桌面客户端跑 DSH",
		
		
		maxCostZh: "L0 有警告：读敏感路径，安装包较大",
		flags: { scenePack: "remote" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "zhu1090093659-dsh-web",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 3,
		oneLinerZh: "在浏览器里用 DSH，带任务看板与皮肤",
		
		
		maxCostZh: "L0 有警告：含大量二进制，注意暴露面",
		flags: { scenePack: "remote" },
		nominatedBy: "l1",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "ccch1mneyyy-dsh-tui",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 4,
		oneLinerZh: "换上 Claude Code 风格的终端界面",
		
		
		maxCostZh: "只改终端观感与交互，不改能力",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "dsh-tauri-deepseek-harness-desktop",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 5,
		oneLinerZh: "免配环境的 Tauri 桌面版 DSH",
		
		
		maxCostZh: "预置插件偏多，版本跟进可能慢半拍",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "shaobeichen-dsh-pocket",
		primaryScene: "entry",
		status: "curated",
		batch: "p0",
		
		weight: 6,
		oneLinerZh: "电脑跑 dsh web，手机扫码同步访问",
		
		
		maxCostZh: "公网访问要自己加防护，注意安全",
		nominatedBy: "star-scan",
		curatedAt: AT,
		curatedBy: BY,
	},
	{
		slug: "shanliuling-dsh-image-gen",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 1,
		oneLinerZh: "在 DSH 聊天里直接生成图片",
		maxCostZh: "依赖外部图像模型服务",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "freestylefly-awesome-gpt-image-2",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 2,
		oneLinerZh: "GPT Image 提示词模板与案例库",
		maxCostZh: "只提供提示词与案例，不含生成工具",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "ysr666-dsh-vision-router",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 3,
		oneLinerZh: "给纯文本模型接上视觉链与像素工具",
		maxCostZh: "视觉链依赖第三方服务，额度未标明",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "anionex-dsh-vision-toolkit",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 4,
		oneLinerZh: "粘贴图片做问答、OCR 与 UI 还原",
		maxCostZh: "只处理图片输入，不含生图",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "saos-3624-dsh-see-now",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 5,
		oneLinerZh: "实时看屏，按画面变化筛帧",
		maxCostZh: "仅看屏幕画面，不操作键鼠",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "miaotofu01-study-mate",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 2,
		oneLinerZh: "定学习路线、讲知识、带做项目",
		maxCostZh: "需自备想学的科目与目标",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "electricitysheep-dsh-handbook",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 3,
		oneLinerZh: "DSH 从 0 到 1 手册，含插件开发与实测",
		maxCostZh: "无许可证，二次分发需自行确认",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "ikalus1988-misakanet",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 4,
		oneLinerZh: "基于 git 的调试经验微课库",
		maxCostZh: "需本地 Python 环境并访问本地路径",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "li-evan-bloomtutor",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 5,
		oneLinerZh: "苏格拉底式 AI 导师，自适应课程与练习",
		maxCostZh: "需自行部署 Web 应用或接入技能",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "whiteguo233-openbiliclaw",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 1,
		oneLinerZh: "从 14 个平台按你的兴趣找内容",
		maxCostZh: "需配平台登录，含远程脚本执行",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zhuyansen-new-term-radar",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 2,
		oneLinerZh: "每天从 X、GitHub 等抓 AI 新词",
		maxCostZh: "只报新词线索，不含完整解读",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "c1overzz-dsh-bili-scroll",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 3,
		oneLinerZh: "每天替你刷一轮 B 站并写日报",
		maxCostZh: "依赖 B 站登录，只读字幕内容",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "lockybee-dsh-douyin-agent",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 4,
		oneLinerZh: "DSH 原生抖音助手，带观看日报",
		maxCostZh: "只支持抖音，需本机登录态",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "joeseesun-qiaomu-rss-dsh",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 5,
		oneLinerZh: "在 DSH 里读 RSS，和 AI 对话伴读",
		maxCostZh: "只读 RSS 源，需自备订阅地址",
		nominatedBy: "editor",
		curatedAt: AT2,
		curatedBy: BY,
	},

];

/** 候补（P1 15）：待读完 L0 reasons 并补文案后转 curated（R-26b） */
export const CANDIDATES: CurationItem[] = [
	{ slug: "strukto-ai-mirage", primaryScene: "coding", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：动态执行 eval/Function" },
	{ slug: "nanmicoder-dsh-agent-teams", primaryScene: "coding", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：访问敏感路径 ×2" },
	{ slug: "titanwings-distilly", primaryScene: "writing", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：访问敏感路径 ×4" },
	{ slug: "lipu-jpg-openwrite", primaryScene: "writing", status: "candidate", batch: "p1", flags: { newStar: true }, nominatedBy: "picks", note: "L0 warn：修改系统配置；newStar 候补" },
	{ slug: "liustack-modlens", primaryScene: "visual", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：动态执行 eval/Function" },
	{ slug: "op7418-dsh-guizang-design", primaryScene: "visual", status: "candidate", batch: "p1", flags: { scenePack: "design" }, nominatedBy: "picks", note: "L0 warn：动态执行；设计包候补" },
	{ slug: "clearailhc-clearai-dsh", primaryScene: "research", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：动态执行 ×2" },
	{ slug: "nwflower-dsh-chat-import", primaryScene: "office", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：动态执行" },
	{ slug: "omdsh-dev-dsh-mnemon", primaryScene: "memory", status: "candidate", batch: "p1", flags: { scenePack: "memory" }, nominatedBy: "picks", note: "L0 warn：动态执行 + 访问敏感路径；记忆包候补" },
	{ slug: "csyangwen-dsh-memory-evolve", primaryScene: "memory", status: "candidate", batch: "p1", flags: { scenePack: "memory" }, nominatedBy: "picks", note: "L0 warn：访问敏感路径 ×4；记忆包候补" },
	{ slug: "liguobao-ds-harness-remote", primaryScene: "automation", status: "candidate", batch: "p1", flags: { scenePack: "remote" }, nominatedBy: "picks", note: "L0 warn：读敏感路径 + 动态执行；远程包候补" },
	{ slug: "xcisxc29-dsh-wechat", primaryScene: "automation", status: "candidate", batch: "p1", flags: { newStar: true }, nominatedBy: "picks", note: "L0 warn：动态执行；newStar 候补" },
	{ slug: "chromoany-dsh-notify-me", primaryScene: "automation", status: "candidate", batch: "p1", flags: { scenePack: "automation" }, nominatedBy: "picks", note: "L0 warn：动态执行 ×3；自动化包候补" },
	{ slug: "han-1413141-dsh-cost-meter", primaryScene: "model", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：脚本远程管道执行" },
	{ slug: "toby-bridges-api-relay-audit", primaryScene: "safety", status: "candidate", batch: "p1", nominatedBy: "star-scan", note: "L0 warn：访问敏感路径 ×3" },
];

/** 排除（不进池；validate-curation 断言它们不在 curated 里） */
export const EXCLUDED: { slug: string; reason: string }[] = [
	{ slug: "mmparko-dsh-purge", reason: "破甲 / 越狱类，永久排除" },
	{ slug: "callmegulab-dsh-purge-safe", reason: "破甲 / 越狱类，永久排除" },
	{ slug: "minglink-dsh-jailbreak-workflow", reason: "破甲 / 越狱类，永久排除" },
	{ slug: "kingcharleslzy-ai-dsh-spicy", reason: "NSFW / 越狱类，永久排除" },
	{ slug: "morluto-rea", reason: "star 量级异常待核（493k★），核实 repo 前不入选" },
];

/** 全部记录（curated + candidate；excluded 单独存） */
export const CURATION: CurationItem[] = [...CURATED, ...CANDIDATES];

export const CURATION_BY_SLUG: Record<string, CurationItem> = Object.fromEntries(CURATION.map((c) => [c.slug, c]));

/** 本周更新：双周一批，每批 6–8 个已发布 slug（`?batch=02` 切换；默认 01） */
export const WEEKLY_BATCHES: { id: string; date: string; slugs: string[] }[] = [
	{
		id: "01",
		date: "2026-12-23",
		slugs: [
			"tt-a1i-archify",
			"alchaincyf-nuwa-skill",
			"tencent-browserskill",
			"rohitg00-agentmemory",
			"xmanrui-dsh-im",
			"evermind-ai-everos",
			"lennney-stop-that-shit",
		],
	},
	{
		id: "02",
		date: "2027-01-06",
		slugs: [
			"dsh-market-dsh-market",
			"anywhere-labs-dsh-desktop",
			"mvanhorn-last30days-skill",
			"alchaincyf-huashu-design",
			"kenryu42-cc-safety-net",
			"elysia395-dsh-wallpaper-engine",
			"zenstory-ai-oh-story-dsh",
		],
	},
	{
		id: "03",
		date: "2027-01-20",
		slugs: [
			"bowenliang123-dsh-context",
			"dream-num-dsh-univer-office",
			"jesseovo-last30days-skill-cn",
			"kunkundi-crossdesk",
			"tencentcloudbase-cloudbase-ai-toolkit",
			"meteornox-deepseek-balance-whale-widget",
			"roland0511-dsh-marktext",
		],
	},
];

/** 场景包元信息（成员由 flags.scenePack 派生；缺员显示「还有 N 件待复核」） */
export const SCENE_PACKS: { key: string; scene: SceneSlug; zh: string; en: string; descZh: string; descEn: string }[] = [
	{ key: "writing", scene: "writing", zh: "场景包 · 写作与内容", en: "Scenario pack · Writing & content", descZh: "公文、小说、风格蒸馏与近期调研相关的能力整理。", descEn: "Capabilities for official documents, fiction, style distillation and recent-info research." },
	{ key: "design", scene: "visual", zh: "场景包 · 设计与图表", en: "Scenario pack · Design & diagrams", descZh: "架构图、信息图、设计稿等图表与设计能力整理。", descEn: "Diagram and design capabilities, from architecture diagrams to deliverable design files." },
	{ key: "memory", scene: "memory", zh: "场景包 · 记忆与上下文", en: "Scenario pack · Memory & context", descZh: "跨会话记忆项目与上下文的插件整理。", descEn: "Plugins for remembering projects and context across sessions." },
	{ key: "automation", scene: "automation", zh: "场景包 · 自动化与浏览器", en: "Scenario pack · Automation & browser", descZh: "浏览器操作、桌面通知与中断续跑的自动化能力整理。", descEn: "Automation: browser actions, desktop notifications and resuming interrupted runs." },
	{ key: "remote", scene: "automation", zh: "场景包 · 远程与多端渠道", en: "Scenario pack · Remote & channels", descZh: "桌面客户端、Web 聚合、P2P 远程与 IM 渠道的入口整理。", descEn: "Entries for desktop client, web aggregation, P2P remote access and IM channels." },
];
