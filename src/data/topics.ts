/**
 * DSH 专题分类注册表（SSOT，V1.55.0 起不再生成独立专题 Hub 页）。
 * 专题要点、时间线与证据矩阵已并入对应栏目页（/releases/、/play/）与 TRACE五维测评（/trace/）；
 * 本表继续承担文章 topic_slugs 归类与首页/门户专题卡的数据源。
 * 本文件保持自包含（不 import 本地运行时模块），便于 Node 脚本直接加载校验。
 * 公开文案约束：只做信息整理，不含人群标签与选型结论词（validate:copy 自动扫描）。
 */

export interface TopicKeyPoint {
	text: string;
	href: string;
}

export interface TopicTimelineItem {
	date: string;
	label: string;
	href: string;
}

export type EvidenceLinkKind = "release" | "eval" | "artifact" | "guide" | "trouble" | "l0" | "scene" | "play" | "plugins";

export interface TopicLink {
	kind: EvidenceLinkKind;
	label: string;
	href: string;
	note?: string;
}

export interface TopicDef {
	slug: string;
	status: "draft" | "live" | "archived";
	no: string;
	name: string;
	scope: string;
	columns: string[];
	verifiedAt: string;
	keyPoints: TopicKeyPoint[];
	timeline?: TopicTimelineItem[];
	evidenceLinks: TopicLink[];
	playSlugs?: string[];
	relatedTopics: string[];
}

export const TOPICS: TopicDef[] = [
	{
		slug: "dsh-0-4-and-desktop",
		status: "live",
		no: "T1",
		name: "DSH 0.4 与桌面客户端",
		scope: "整理 DeepSeek Harness 0.4.x（alpha.1 至 0.4.1-alpha.1）与官方桌面客户端相关的更新条目、接口调整、安装升级与卸载事实。内容以官方 Release 原文和站内已核对课件为准，第三方客户端不混入官方条目。",
		columns: ["release"],
		verifiedAt: "2026-12-31",
		keyPoints: [
			{ text: "0.4.0-rc.1 发布说明共 70 条：新增功能 3 条、体验优化 13 条、问题修复 22 条、其他变更 32 条。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" },
			{ text: "桌面端在插件保持长连接时的更新重启超时已修复，确认弹窗会提示将被中断的会话与后台任务。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1" },
			{ text: "0.4.0 系列多次调整 Cordis 与 Agent/Session 接口（服务键名分隔符由 . 改为 :、ctx.on 参数改为对象、AgentFactory.start 取代旧启动接口等），多条注明需按升级指南迁移。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" },
			{ text: "截至 2026-12-31，本站版本页已同步 22 个官方 Release，0.4.x 线包含 alpha.1、alpha.2、alpha.3、rc.1、rc.2 与 0.4.1-alpha.1 六个预发布版本。", href: "/releases/" },
		],
		timeline: [
			{ date: "2026-12-23", label: "v0.4.0-alpha.1：多目录工作区、辅助模型配置，52 条发布条目", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1" },
			{ date: "2026-12-26", label: "v0.4.0-alpha.2：会话全文搜索、Fiber 任务能力等 19 条更新", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2" },
			{ date: "2026-12-26", label: "v0.4.0-alpha.3：上下文压缩沿用当前推理档位修复等 3 条更新", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3" },
			{ date: "2026-12-26", label: "v0.4.0-rc.1：首个候选发布版，汇总 0.4.0 主要变更共 70 条", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" },
			{ date: "2026-12-29", label: "v0.4.0-rc.2：新建文件权限改为 0644、已结束轮次显示分叉按钮修复等 2 条更新", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2" },
			{ date: "2026-12-29", label: "v0.4.1-alpha.1：五种会话模式简化为智能体模式、自动权限审查升级等 25 条更新", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1" },
		],
		evidenceLinks: [
			{ kind: "release", label: "官方版本动态与中文速读", href: "/releases/", note: "本站已同步 22 个官方 Release，含预发布标识、发布时间与原文链接。" },
			{ kind: "release", label: "0.4.0 至 0.4.1 更新报告（171 条）", href: "/blog/dsh-0-4-to-0-4-1-update-report/", note: "逐条整理 0.4.0-alpha.1 至 0.4.1-alpha.1 的官方更新条目与对应升级指南。" },
			{ kind: "guide", label: "升级前核对与迁移步骤", href: "/dsharness-guide/install/version-upgrade/", note: "课件路径：安装与配置 / 版本升级。" },
			{ kind: "guide", label: "官方桌面客户端安装说明", href: "/dsharness-guide/install/desktop-app/", note: "课件路径：Windows / macOS / Linux 安装包与系统要求。" },
			{ kind: "guide", label: "桌面客户端卸载与残留处理", href: "/dsharness-guide/install/desktop-uninstall/", note: "课件路径：卸载步骤与配置目录核对。" },
			{ kind: "guide", label: "Cordis 基础与插件生命周期", href: "/dsharness-guide/develop/cordis-basics/", note: "配合 0.4 接口调整条目阅读上下文。" },
			{ kind: "guide", label: "服务与事件监听机制", href: "/dsharness-guide/develop/services-events/", note: "对应 ctx.on() / ctx.once() 参数形式变更。" },
		],
		relatedTopics: ["trace-dsh-lab-notes", "remote-use-and-cua"],
	},
	{
		slug: "plugin-security-and-residue",
		status: "live",
		no: "T2",
		name: "插件安全边界与卸载残留",
		scope: "整理静态体检 L0、动态观测 L0+、权限访问与卸载后文件残留的可核对事实。不评价插件好坏，只记录测试时实际写入与卸载后实际剩下的内容。",
		columns: ["evidence"],
		verifiedAt: "2026-12-28",
		keyPoints: [
			{ text: "L0 是基于仓库元数据、文件树与源码抽样的只读静态初筛，不执行 npm 安装，也不监控运行时网络请求。", href: "/l0/" },
			{ text: "L1 报告中有四例记录了卸载后数据目录、默认模型指向或凭据未被一并清除（0004、0007、0029、0030）。", href: "/eval/AGIDSH-E-2026-0007/" },
			{ text: "0007 评测记录 remove --force 非交互卸载后保留 28MB 数据目录与两处 DSH 配置。", href: "/eval/AGIDSH-E-2026-0007/" },
			{ text: "0032 提供了对照样本：安装期写入的 cordis.patch.yml 修改行在卸载时按 sha 逐位自动回退，两 profile 装前装后逐字节一致。", href: "/eval/AGIDSH-E-2026-0032/" },
		],
		evidenceLinks: [
			{ kind: "eval", label: "AGIDSH-E-2026-0004 · dsh-our-free-model", href: "/eval/AGIDSH-E-2026-0004/", note: "卸载后数据目录残留 14.6MB，默认模型仍指向该插件。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0007 · agentmemory", href: "/eval/AGIDSH-E-2026-0007/", note: "卸载保留 28MB 数据目录与两处配置；hooks 含 npx 缓存绝对路径。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0029 · dsh-opencode-go", href: "/eval/AGIDSH-E-2026-0029/", note: "账号凭据记录不随 remove 清除，需先在设置中删除账号。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0030 · dsh-pentester", href: "/eval/AGIDSH-E-2026-0030/", note: "remove 返回 exit 0 后 272K / 26 文件与含凭据文件仍留存。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0032 · dsh-archive-manager", href: "/eval/AGIDSH-E-2026-0032/", note: "对照组：cordis.patch.yml 安装期改写行随卸载按 sha 回退。" },
			{ kind: "l0", label: "L0 静态体检全站结果", href: "/l0/", note: "查看通过 / 注意 / 风险 / 未检四种静态初筛结果分布。" },
			{ kind: "l0", label: "L0+ 沙箱动态观测记录", href: "/l0plus/", note: "回答装得上吗、挂得上吗，不跑真实任务也不打 L1 分。" },
			{ kind: "guide", label: "插件来源核查与包身份确认", href: "/dsharness-guide/plugins/find-and-verify/", note: "区分 GitHub 仓库、npm 包名与站内 slug。" },
		],
		relatedTopics: ["trace-dsh-lab-notes", "dsh-0-4-and-desktop"],
	},
	{
		slug: "trace-dsh-lab-notes",
		status: "live",
		no: "T3",
		name: "TRACE-DSH 实测现场",
		scope: "把已发布的 32 份 TRACE-DSH 报告里的测试任务、失败现场、环境差异与版本口径错位写成实验室记录。只解释测了什么、分数扣在哪、哪些环境条件影响了结果。",
		columns: ["evidence"],
		verifiedAt: "2026-12-28",
		keyPoints: [
			{ text: "TRACE-DSH 采用五维 20 项（T 可信任度 / R 可靠性 / A 适用性 / C 规范性 / E 有效性），每项 4 个子项；逐项口径与算分示例见五维解释文。", href: "/blog/trace-dsh-five-dimensions-20-items/" },
			{ text: "32 份已发布报告的编号测试任务数为 1–9 条不等：5 条占 9 份、6 条占 7 份、8 条占 6 份，其余按被测形态为 1、3、4、7、9 条。", href: "/evaluation/" },
			{ text: "每条测试记录 id、task、result（pass / partial / fail）、wallMs、tokenDelta、manualIntervention 与 traceRef。", href: "/evaluation/" },
			{ text: "0030 号报告 8 条 T 任务全部 pass，综合分为 3.8：任务通过数不直接等同五维 20 项总分，安全与权限子项同样计入评分。", href: "/eval/AGIDSH-E-2026-0030/" },
		],
		evidenceLinks: [
			{ kind: "eval", label: "AGIDSH-E-2026-0024 · ModLens（4.3）", href: "/eval/AGIDSH-E-2026-0024/", note: "6 条任务全 pass；首轮零视觉后端时返回结构化失败证据，配置后重跑。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0027 · design-studio（4.3）", href: "/eval/AGIDSH-E-2026-0027/", note: "5 条任务 4 pass / 1 unavailable（环境缺 Chromium 库与目录权限异常），综合分 4.3。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0019 · novel-writer（不可用）", href: "/eval/AGIDSH-E-2026-0019/", note: "README 写 0.2.x、仓库 Release 停在 v0.1.8；豁免版本闸门后启动报 settingsNamespace 导出缺失 SyntaxError，页面判定不可用。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0018 · dsh-workbench（不可用）", href: "/eval/AGIDSH-E-2026-0018/", note: "Linux 环境找不到 Windows 路径 python.exe，首页与设置页读取失败，页面判定当前环境不可用。" },
			{ kind: "eval", label: "AGIDSH-E-2026-0013 · open-artifacts（3.8）", href: "/eval/AGIDSH-E-2026-0013/", note: "被测 0.35.0（GitHub Release 版本），评测时 npm 已发布 0.36.0。" },
			{ kind: "artifact", label: "0001 号评测产物档案", href: "/eval/AGIDSH-E-2026-0001/artifact/", note: "插件生成的运行时架构图与验收截图原样归档。" },
			{ kind: "release", label: "TRACE-DSH 评测方法与全部报告索引", href: "/evaluation/", note: "五维 20 项评测方法与全部报告。" },
		],
		relatedTopics: ["plugin-security-and-residue", "dsh-0-4-and-desktop"],
	},
	{
		slug: "remote-use-and-cua",
		status: "live",
		no: "T4",
		name: "远程使用与电脑操作",
		scope: "整理 Web 远程连接、聊天模式、跨设备分享与 Computer Use（电脑操作）相关的官方变更、玩法路线与权限边界。把版本条目、玩法方案和课件放在同一张时间线上对照。",
		columns: ["play"],
		verifiedAt: "2026-12-31",
		keyPoints: [
			{ text: "0.3.0-rc.1 新增 Web 远程连接设置，支持二维码、登录链接和设备配对管理，并提供插件标准化连接鉴权 API。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1" },
			{ text: "0.3.0-rc.3 起默认启用自动电脑操作（CUA）插件；0.3.0-rc.2 起也可在插件页的内置插件配置中手动开启。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3" },
			{ text: "0.4.0 系列新增 CUA 暂停状态胶囊、Windows 多显示器缩放偏移修复，并改为按需通过 cua 技能加载操作说明。", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" },
			{ text: "玩法第 01 期当前 e2eTested 为 false：路线与步骤来自官方说明与资源卷，尚未用真实 IM 账号做端到端绑定实跑。", href: "/play/01-chat-group-remote/" },
		],
		timeline: [
			{ date: "2026-11-22", label: "v0.2.3-alpha.1：Web 远程登录与设备配对、cua-mcp 外部调用", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.1" },
			{ date: "2026-12-11", label: "v0.3.0-alpha.1：导入 DeepSeek 会话并提供聊天模式、设备在线状态管理", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1" },
			{ date: "2026-12-12", label: "v0.3.0-rc.1：Web 远程连接设置汇总（二维码 / 登录链接 / 配对）", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1" },
			{ date: "2026-12-16", label: "v0.3.0-rc.3：CUA 默认启用、显示虚拟指针轨迹", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3" },
			{ date: "2026-12-26", label: "v0.4.0-rc.1：CUA 暂停胶囊、鼠标相对位移、cua 技能按需加载", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1" },
			{ date: "2026-12-29", label: "v0.4.1-alpha.1：自动电脑操作（CUA）支持按智能体预设开关，极简模式默认不提供", href: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1" },
		],
		evidenceLinks: [
			{ kind: "guide", label: "Computer Use 电脑操作设置与开关", href: "/dsharness-guide/use/computer-use/", note: "课件路径：使用与对话 / 电脑操作。" },
			{ kind: "guide", label: "模式与权限边界说明", href: "/dsharness-guide/use/modes-permissions/", note: "课件路径：智能体、聊天、传统模式与沙箱权限。" },
			{ kind: "guide", label: "导入 DeepSeek 对话与聊天模式", href: "/dsharness-guide/use/chat-import/", note: "对应 0.3.0 起的聊天模式与对话导入条目。" },
			{ kind: "guide", label: "网络与代理配置", href: "/dsharness-guide/install/network-proxy/", note: "远程连接与模型访问前的网络环境核对。" },
			{ kind: "guide", label: "公网部署与访问边界", href: "/dsharness-guide/install/public-deployment/", note: "公网开放 Web 入口前的鉴权与网络边界说明。" },
			{ kind: "guide", label: "客户端与外部工具接入", href: "/dsharness-guide/plugins/clients-and-tools/", note: "第三方客户端与工具接入形态说明。" },
			{ kind: "trouble", label: "npx 启动卡住、下载很慢", href: "/troubleshooting/#t01", note: "排错指纹 T01：冷缓存下载耗时与镜像核对。" },
		],
		playSlugs: ["01-chat-group-remote"],
		relatedTopics: ["dsh-0-4-and-desktop", "plugin-security-and-residue"],
	},
];

export const TOPIC_MAP: Record<string, TopicDef> = Object.fromEntries(TOPICS.map((t) => [t.slug, t]));
export const LIVE_TOPICS = TOPICS.filter((t) => t.status === "live");

export function isKnownTopicSlug(slug: string): boolean {
	return Object.prototype.hasOwnProperty.call(TOPIC_MAP, slug);
}

/** 专题归并落地页：T1/T4 并入栏目页，T2/T3 并入 TRACE五维测评（/trace/），旧 /topics/ URL 301 到此 */
export const TOPIC_LANDING: Record<string, string> = {
	"dsh-0-4-and-desktop": "/releases/",
	"plugin-security-and-residue": "/trace/",
	"trace-dsh-lab-notes": "/trace/",
	"remote-use-and-cua": "/play/",
};
export const topicHref = (slug: string): string => TOPIC_LANDING[slug] ?? "/blog/";
