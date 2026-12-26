/** 精选池（编辑判断的唯一数据源）。
 *
 *  改一张卡 = 改这里一条 + 跑一次 build（`npm run validate:curation` 先校验）。
 *  - status: "curated"   = 已发布（门户 / 场景页 / 详情页精选分支 / sitemap 都只认它）
 *  - status: "candidate" = 候补（P1，待读完 L0 reasons 并补文案后转 curated）
 *  - status: "excluded"  = 排除（黑名单；见 EXCLUDED）
 *  2026-12-24：13 个工作场景每场景 10 条 + 平台层 6 条 = 136 条 curated；CANDIDATES 已清空（15 条全部转正）。
 *  2026-12-26（V1.39 分类体系 v1.3）：编辑判断层 136 → 146（新增 §9 周涨幅 Top10）；专区归并 6 旧场景 + 新建 OPC。
 *  专区归属：`zones` 显式覆盖 > 旧 primaryScene 映射（ZONE_OF_LEGACY_SCENE）；撤并旧场景的条目 zones=[]，只回一级类目精选池。
 *  计数一律由 status=curated 派生，不要在页面写死「146」。
 */
import type { LegacySceneSlug, ZoneSlug } from "./taxonomy.ts";
import { ZONE_OF_LEGACY_SCENE } from "./taxonomy.ts";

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
	/** 旧工作场景（溯源与 zone 默认归并依据）；13 场景 + 平台层 entry */
	primaryScene: LegacySceneSlug;
	secondaryScenes?: LegacySceneSlug[];
	/** 专区归属覆盖（含空数组：只回一级类目池）；未定义时按 ZONE_OF_LEGACY_SCENE 派生 */
	zones?: ZoneSlug[];
	/** OPC·一人公司 五段工作流编号（1 找选题 / 2 做内容 / 3 找客户 / 4 交付 / 5 合规与账） */
	opcSegment?: 1 | 2 | 3 | 4 | 5;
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
	reviewedAt: "2026-12-24",
	reviewedBy: "华哥 · AGIDSH",
	recheckDays: 90,
	/** 默认语料版本（详情页/卡片「适用版本」） */
	appliesTo: "dsh 0.3.x",
};

const BY = CURATION_META.reviewedBy;
const AT = CURATION_META.reviewedAt;
const AT2 = "2026-12-24";

/** 已发布（136：13 个工作场景 × 10 + 平台层 6） */
const CURATED_BASE: CurationItem[] = [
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


	// ───────────── 2026-12-24 扩容：13 个工作场景每场景补齐到 10（+65：转正 15 + 新增 50） ─────────────
	{
		slug: "lipu-jpg-openwrite",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "小说创作工作台，含 56 个小说工具",
		flags: { newStar: true },
		maxCostZh: "L0 有警告：安装脚本改系统配置",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "titanwings-distilly",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "把同事的做事方式蒸馏成可复用技能",
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "woniuniuniu-dsh-media-desk",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "自媒体工作台：记灵感，生成脚本、封面与分镜",
		maxCostZh: "生图需自备 Key，发布要手动复制",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "wm-1688-dsh-workbench",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "公众号选题、写稿、审稿、排版与配图一条线",
		maxCostZh: "安装后要完全退出并重启 DSH 生效",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "akira399-dsh-novel-writer",
		primaryScene: "writing",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "九阶段门禁流程写网文，带世界书与一致性检查",
		maxCostZh: "需新版 DSH 与 Node 18+ 环境",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "op7418-dsh-guizang-design",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "歸藏设计：网页 PPT、图文卡片与网页排版",
		flags: { scenePack: "design" },
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "liustack-modlens",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "给纯文本模型外挂视觉，粘贴图片得结构化证据",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "dayuanjiang-next-ai-draw-io",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "对话生成并编辑 draw.io 图表",
		maxCostZh: "在线 demo 有使用限制，本地要自行部署",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "devin-axis-deepseek-design",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "原生设计与视频插件，覆盖 PPT 与视频创作",
		maxCostZh: "许可未声明，且需 Bun 与新版 DSH",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "orderg-x-dsh-design-studio",
		primaryScene: "visual",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "右侧栏设计工作台，模板组件点选后导出代码",
		maxCostZh: "模板、组件与图标为内置素材库",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "strukto-ai-mirage",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "给 AI 代理用的统一虚拟文件系统",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "nanmicoder-dsh-agent-teams",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "把 DSH 会话编成多代理协作团队",
		maxCostZh: "L0 有警告：会访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zseven-w-dsh-game-studio",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "一句话做小游戏，侧边栏试玩并可换 AI 美术",
		maxCostZh: "需 Node 24+ 和模型 API Key",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "qingyuna-answer-me-with-html",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "把复杂问题的回答做成一页可读 HTML",
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "hyhmrright-brooks-lint",
		primaryScene: "coding",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "给 AI 代码做架构、技术债与测试审查的技能包",
		maxCostZh: "部分技能需 Python 3 与 Lean 4",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "nwflower-dsh-chat-import",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "把 14 种外部代理聊天记录导入为可恢复会话",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "fylaropen-dsh-fylar-office-editor",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "预览、编辑 Office 文档并生成 DOCX",
		maxCostZh: "L0 有警告：未声明许可证",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zhaoolee-notes",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "锤子便签风格便签，可导出图片与公众号格式",
		maxCostZh: "需 Docker 私有化部署，非纯前端插件",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "topmindspace-dsh-super-kanban",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "从 DSH 会话梳理任务目标、进度与子任务看板",
		maxCostZh: "首次使用需确认活跃周期并扫描会话",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "miaoqichuan-new-litigation-visualization",
		primaryScene: "office",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "诉讼可视化：时间轴、关系图与案件看板",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "clearailhc-clearai-dsh",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		weight: 5,
		oneLinerZh: "把经证据核验的研究长成可浏览的领域本体",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "taxueseek-argo",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "多引擎检索与深度研究，覆盖 300+ 来源",
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "perrylink-dsh-industry-research",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "产业链、政策追踪与公司研究卡片生产",
		maxCostZh: "卸载时要手动移除配置行",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "1692775560-dsh-mimir-academic-research",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "科研工作台：LaTeX、arXiv 与实验",
		maxCostZh: "需 Node 22+ 和模型 API Key",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "thebiggavin-marketingdashboard",
		primaryScene: "research",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "一屏看 A 股、港股、美股行情与板块热点",
		maxCostZh: "L0 有警告：含二进制可执行文件",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "liguobao-ds-harness-remote",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "加密 P2P 远程访问本机 DSH 工作区",
		flags: { scenePack: "remote" },
		maxCostZh: "L0 有警告：读敏感路径并动态执行",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "xcisxc29-dsh-wechat",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "把微信接成 DSH 的对话渠道",
		flags: { newStar: true },
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "chromoany-dsh-notify-me",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "需要你操作或回复完成时发桌面提醒",
		flags: { scenePack: "automation" },
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "omdsh-dev-dsh-browser",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "Chrome 扩展让 DSH 直接操控浏览器",
		maxCostZh: "仅适配 DSH 0.2.2-rc.2 版本",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "titanwings-dsh-automation",
		primaryScene: "automation",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "按计划在全新会话里自动运行编码任务",
		maxCostZh: "需宿主常开，无人值守前先 Run now 试跑",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "omdsh-dev-dsh-mnemon",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "三层内存控制面：持久上下文、文档与长期记忆",
		flags: { scenePack: "memory" },
		maxCostZh: "L0 有警告：读敏感路径并动态执行",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "csyangwen-dsh-memory-evolve",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "跨会话长期记忆与技能自我进化，纯插件实现",
		flags: { scenePack: "memory" },
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "picks",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zilliztech-memsearch",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "用 Milvus 做跨代理的统一记忆层",
		maxCostZh: "L0 有警告：脚本走远程管道执行",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "agentscope-ai-reme",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "给代理做记忆管理：记住、精炼与按需召回",
		maxCostZh: "L0 有警告：含二进制可执行文件",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "mnemon-dev-mnemon",
		primaryScene: "memory",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "图谱化跨会话记忆，单一二进制兼容多个宿主",
		maxCostZh: "Windows 仅支持 Memory 命令",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "han-1413141-dsh-cost-meter",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "统计会话成本、预算与余额，带峰谷定价",
		maxCostZh: "L0 有警告：脚本走远程管道执行",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "v1ki-dsh-plugin-subscriptions",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "把各家 AI 订阅 OAuth 接成模型源",
		maxCostZh: "需自备三家订阅，并在 Web 端登录",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "ianzhyh-workbuddy-to-dsh",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "把 WorkBuddy 登录模型转成本地接口",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zh667-tokenledger",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "零配置统计中转站令牌用量，无需给凭据",
		maxCostZh: "钉版本需填完整 40 位 commit SHA",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "suliucanying-dsh-billing-statistics",
		primaryScene: "model",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "看板式统计各模型调用、Token 与花费",
		maxCostZh: "PDF 导出需本机中文字体，否则报错",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "toby-bridges-api-relay-audit",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "审计 API 中转的提示注入、模型替换与篡改",
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "unclecheng-li-deepsec",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "审计 AI 生成代码的安全问题，附授权渗透测试",
		maxCostZh: "L0 有警告：含动态执行与二进制",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "xiajiajun516-dsh-config-manager",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "备份、导出、加密与迁移 DSH 配置，支持回滚",
		maxCostZh: "L0 有警告：会访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "lire1131-dsh-undo-savepoint",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "崩溃救援：回退配置与插件代码，带安全模式",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "perrylink-dsh-permission-rules",
		primaryScene: "safety",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "用声明式允许、拒绝、询问规则管工具权限",
		maxCostZh: "规则需手工编写，按工具名与参数匹配",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "vlln-whale-girl",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "右下角 QQ 宠物形态的鲸鱼娘，可拖拽投喂",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "yyh-001-dsh-meme",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "输入框一键发表情包，支持斗图与 AI 学图",
		maxCostZh: "L0 有警告：访问本机敏感路径",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "ayase34-gal-view",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "把会话界面换成 galgame 游戏样式",
		maxCostZh: "数据存浏览器，清站点数据会重置",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "webkubor-dsh-bloom-theme",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "莫兰迪配色主题，四套变体支持明暗切换",
		maxCostZh: "只改界面配色，不改变任何功能",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "nagi-ovo-dsh-ads",
		primaryScene: "fun",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "把 DSH 改成 2005 年门户页面",
		maxCostZh: "仅兼容至 DSH 0.2.2-rc.1",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "dickpy-dsh-imagegen",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "在 Web 界面接兼容接口做文生图与图生图",
		maxCostZh: "L0 有警告：读敏感路径并动态执行",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "wonderandyou-dsh-qwen-paint",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "调用本机 ComfyUI 的千问模型出图",
		maxCostZh: "L0 有警告：含动态执行代码",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "fandc520-dsh-comfyui",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "把 ComfyUI 工作流接进 DSH 对话",
		maxCostZh: "仅适配 DSH 0.1.2 到 0.3 前版本",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "q253595422-dsh-imagegen-video",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "带无限画布的图片与视频生成工作台",
		maxCostZh: "L0 有警告：读敏感路径并动态执行",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "yang0-dsh-handraw-style",
		primaryScene: "image",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "按共享画风做封面、知识卡与套图的创作台",
		maxCostZh: "未声明许可证，需配 Images 接口",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "ericwang1358-dsh-web-studyhub",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "把自有资料变成题目与间隔复习",
		maxCostZh: "需 DSH 0.2+，题库来自你自己的资料",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "pingfanfan-hello-dsh",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "从零学 DSH 插件开发，带 22 个中文实例",
		maxCostZh: "教程以中文为主，Web UI 需加参数启用",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "joeseesun-qiaomu-ui-learn-dsh",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "界面审美学习：设计参考、交互标本与测验",
		maxCostZh: "需 Harness 0.2.2-rc.1 版本",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "thu-maic-dsh-openmaic",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "生成教室、幻灯片与交互组件的苏格拉底教学",
		maxCostZh: "幻灯片与组件不在服务端生成",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "hikariming-dshfind",
		primaryScene: "learn",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "学 DSH 原理、插件市场与实践经验",
		maxCostZh: "L0 有警告：未声明许可证",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "zhaohongxuan-dsh-weread",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "管理微信读书书架与阅读统计，附 AI 总结",
		maxCostZh: "403 时需配置可访问微信读书的代理",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "cocofhu-anime-find",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "对话内多源搜番，展示 Bangumi 条目信息",
		maxCostZh: "不要用 Git 源或旧包名安装",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "frostming-dsh-hongguo",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "在右侧栏刷红果短剧，和代理干活并行",
		maxCostZh: "依赖 openhongguo 与红果短剧页面",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "yjl9903-animegarden",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "动漫花园镜像：番剧 BT 资源聚合与检索",
		maxCostZh: "只聚合资源索引，不托管文件",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
	{
		slug: "justlovemaki-prismflowagent",
		primaryScene: "radar",
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "多源抓取资讯、模型总结后分发到多终端",
		maxCostZh: "L0 有警告：仓库含私钥/敏感文件",
		nominatedBy: "star-scan",
		curatedAt: AT2,
		curatedBy: BY,
	},
];

/** 专区归属覆盖（分类体系 v1.3）：未列出的条目按旧 primaryScene 自动归并 */
export const ZONE_OVERRIDES: Record<string, { zones: ZoneSlug[]; opcSegment?: 1 | 2 | 3 | 4 | 5 }> = {
	// ── visual 专区重排：S02(10) + S11 image(10) 共 20，保留 12 条，其余 8 条回 D5 一级类目池 ──
	"freestylefly-awesome-gpt-image-2": { zones: [] },
	"saos-3624-dsh-see-now": { zones: [] },
	"ysr666-dsh-vision-router": { zones: [] },
	"dickpy-dsh-imagegen": { zones: [] },
	"wonderandyou-dsh-qwen-paint": { zones: [] },
	"orderg-x-dsh-design-studio": { zones: [] },
	"zseven-w-openpencil": { zones: [] },
	"yang0-dsh-handraw-style": { zones: [] },
	// ── OPC·一人公司（8 条，全部来自存量 136 池跨区挑选，不新增条目；5 段工作流）──
	"mvanhorn-last30days-skill": { zones: ["research", "opc-one-person"], opcSegment: 1 },
	"wm-1688-dsh-workbench": { zones: ["writing", "opc-one-person"], opcSegment: 2 },
	"alchaincyf-huashu-design": { zones: ["visual", "opc-one-person"], opcSegment: 2 },
	"xmanrui-dsh-im": { zones: ["automation", "opc-one-person"], opcSegment: 3 },
	"chromoany-dsh-notify-me": { zones: ["automation", "opc-one-person"], opcSegment: 3 },
	"alchaincyf-huashu-excel": { zones: ["opc-one-person"], opcSegment: 4 },
	"ethanyoq-invoice-downloader": { zones: ["opc-one-person"], opcSegment: 5 },
	"perrylink-dsh-permission-rules": { zones: ["opc-one-person"], opcSegment: 5 },
};

/** 周涨幅 Top10（§9，2026-12-26 入选编辑精选；旧 primaryScene 只作溯源，zones=[] 只回一级类目池） */
export const GROWTH_TOP10: CurationItem[] = [
	{
		slug: "8cheh-dsh-medit",
		primaryScene: "fun",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 1,
		oneLinerZh: "AI 音乐编辑器以左侧栏面板接入 DSH",
		maxCostZh: "助手需复用 DSH 已配置的兼容模型",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #1 · AGIDSH-E-2026-0028",
	},
	{
		slug: "duskriver-dsh-opencode-go",
		primaryScene: "model",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 2,
		oneLinerZh: "在 DSH 里使用 OpenCode Go 模型",
		maxCostZh: "需自备 OpenCode Go API Key",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #2 · AGIDSH-E-2026-0029",
	},
	{
		slug: "fb0sh-dsh-pentester",
		primaryScene: "coding",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 3,
		oneLinerZh: "蜂群式安全插件：5 角色预设与双图工作台",
		maxCostZh: "含调用前拦截网关与 Burp 报文复核",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #3 · AGIDSH-E-2026-0030",
	},
	{
		slug: "amlyczz-dsh-agy-link",
		primaryScene: "coding",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 4,
		oneLinerZh: "接入 Google Antigravity 模型",
		maxCostZh: "需在界面内完成 Google OAuth 登录",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #4 · AGIDSH-E-2026-0031",
	},
	{
		slug: "michengai-dsh-archive-manager",
		primaryScene: "memory",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 5,
		oneLinerZh: "查看、恢复与管理 DSH 已归档会话",
		maxCostZh: "面向归档会话，不含在线会话操作",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #5 · AGIDSH-E-2026-0032",
	},
	{
		slug: "omdsh-dev-dsh-genui",
		primaryScene: "research",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 6,
		oneLinerZh: "在助手回复内联渲染交互式 UI 组件",
		maxCostZh: "需配合 dsh-ui 围栏与浏览器渲染器",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #6 · AGIDSH-E-2026-0033",
	},
	{
		slug: "aureth-labs-dsh-aurabot",
		primaryScene: "automation",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 7,
		oneLinerZh: "给 AI 机器人设定性格声音，在 QQ、B站聊天",
		maxCostZh: "需自备 QQ 账号并接入 OneBot 等模块",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #7 · AGIDSH-E-2026-0034",
	},
	{
		slug: "tranquillitatis-lab-dsh-live-compact",
		primaryScene: "memory",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 8,
		oneLinerZh: "原地压缩已完成轮次并保留前缀缓存",
		maxCostZh: "压缩范围限定为已结束的轮次",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #8 · AGIDSH-E-2026-0035",
	},
	{
		slug: "drscrewdriver-dsh-prime-memory",
		primaryScene: "memory",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 9,
		oneLinerZh: "分层蒸馏记忆，每步前自动注入上下文",
		maxCostZh: "后台蒸馏持续调用模型并写入本地记忆",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #9 · AGIDSH-E-2026-0036",
	},
	{
		slug: "kadaliao-dsh-bots",
		primaryScene: "model",
		zones: [],
		status: "curated",
		batch: "p0",
		weight: 10,
		oneLinerZh: "为每个 bot 独立配置人格、模型与记忆",
		maxCostZh: "多 bot 各自绑定模型并独立运行",
		nominatedBy: "star-scan",
		curatedAt: "2026-12-26",
		curatedBy: BY,
		note: "周涨幅 Top10 #10 · AGIDSH-E-2026-0037",
	},
];

/** 已发布编辑判断层（146 = 136 + 周涨幅 Top10；status=curated 派生） */
export const CURATED: CurationItem[] = [...CURATED_BASE, ...GROWTH_TOP10].map((it) => {
	const ov = ZONE_OVERRIDES[it.slug];
	return ov ? { ...it, ...ov } : it;
});

/** 这条精选挂哪些专区：显式 zones 优先，否则按旧 primaryScene 归并（撤并场景 → 空） */
export function zonesOfCurationItem(it: CurationItem): ZoneSlug[] {
	if (Array.isArray(it.zones)) return it.zones;
	const z = ZONE_OF_LEGACY_SCENE[it.primaryScene];
	return z ? [z] : [];
}

/** 候补（2026-12-24 已全部转正；保留空数组供门户/校验引用） */
export const CANDIDATES: CurationItem[] = [];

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
export const SCENE_PACKS: { key: string; scene: LegacySceneSlug; zh: string; en: string; descZh: string; descEn: string }[] = [
	{ key: "writing", scene: "writing", zh: "场景包 · 写作与内容", en: "Scenario pack · Writing & content", descZh: "公文、小说、风格蒸馏与近期调研相关的能力整理。", descEn: "Capabilities for official documents, fiction, style distillation and recent-info research." },
	{ key: "design", scene: "visual", zh: "场景包 · 设计与图表", en: "Scenario pack · Design & diagrams", descZh: "架构图、信息图、设计稿等图表与设计能力整理。", descEn: "Diagram and design capabilities, from architecture diagrams to deliverable design files." },
	{ key: "memory", scene: "memory", zh: "场景包 · 记忆与上下文", en: "Scenario pack · Memory & context", descZh: "跨会话记忆项目与上下文的插件整理。", descEn: "Plugins for remembering projects and context across sessions." },
	{ key: "automation", scene: "automation", zh: "场景包 · 自动化与浏览器", en: "Scenario pack · Automation & browser", descZh: "浏览器操作、桌面通知与中断续跑的自动化能力整理。", descEn: "Automation: browser actions, desktop notifications and resuming interrupted runs." },
	{ key: "remote", scene: "automation", zh: "场景包 · 远程与多端渠道", en: "Scenario pack · Remote & channels", descZh: "桌面客户端、Web 聚合、P2P 远程与 IM 渠道的入口整理。", descEn: "Entries for desktop client, web aggregation, P2P remote access and IM channels." },
];
