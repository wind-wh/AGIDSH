import type { CourseUnit } from "./course-unit";
import { GUIDE_SECTIONS, GUIDE_LEAVES, GUIDE_ROOT, type GuideSectionKey, type GuideSectionDef } from "./guide-ia";
import { LEGACY_GUIDE_ALL_PATHS, LEGACY_GUIDE_REDIRECTS } from "./legacy-redirects";

import { UNIT as INSTALL_DESKTOP_APP } from "./units/install__desktop-app";
import { UNIT as INSTALL_DESKTOP_UNINSTALL } from "./units/install__desktop-uninstall";
import { UNIT as INSTALL_PROVIDERS } from "./units/install__providers";
import { UNIT as INSTALL_WEB_UI } from "./units/install__web-ui";
import { UNIT as INSTALL_NETWORK_PROXY } from "./units/install__network-proxy";
import { UNIT as INSTALL_PUBLIC_DEPLOYMENT } from "./units/install__public-deployment";
import { UNIT as INSTALL_VERSION_UPGRADE } from "./units/install__version-upgrade";
import { UNIT as PLUGINS_INDEX_SOURCE } from "./units/plugins__index-source";
import { UNIT as REFERENCE_GLOSSARY, GLOSSARY_TERMS } from "./units/reference__glossary";
import { UNIT as USE_CHAT_IMPORT } from "./units/use__chat-import";
import { UNIT as USE_MODES_PERMISSIONS } from "./units/use__modes-permissions";
import { UNIT as USE_SCHEDULE } from "./units/use__schedule";
import { UNIT as USE_MEMORY_MCP } from "./units/use__memory-mcp";
import { UNIT as DEVELOP_FIRST_PLUGIN } from "./units/develop__first-plugin";
import { UNIT as DEVELOP_CONFIG } from "./units/develop__config";
import { UNIT as DEVELOP_TOOLS } from "./units/develop__tools";
import { UNIT as DEVELOP_SERVICES_EVENTS } from "./units/develop__services-events";
import { UNIT as DEVELOP_CORDIS_BASICS } from "./units/develop__cordis-basics";
import { UNIT as DEVELOP_ADVANCED_PATTERNS } from "./units/develop__advanced-patterns";
import { UNIT as DEVELOP_PUBLISH } from "./units/develop__publish";
import { UNIT as DEVELOP_TESTING } from "./units/develop__testing";
import { UNIT as PLUGINS_FIND_AND_VERIFY } from "./units/plugins__find-and-verify";
import { UNIT as PLUGINS_CLIENTS_AND_TOOLS } from "./units/plugins__clients-and-tools";
import { UNIT as USE_PYTHON_SDK } from "./units/use__python-sdk";
import { UNIT as USE_GITHUB_REVIEW } from "./units/use__github-review";
import { UNIT as USE_COMPUTER_USE } from "./units/use__computer-use";
import { UNIT as ARCH_OVERVIEW } from "./units/arch__overview";
import { UNIT as ARCH_TURN_LIFECYCLE } from "./units/arch__turn-lifecycle";
import { UNIT as ARCH_REVERSIBLE_EFFECTS } from "./units/arch__reversible-effects";
import { UNIT as ARCH_SEAMS } from "./units/arch__seams";
import { UNIT as ARCH_TOOL_PIPELINE } from "./units/arch__tool-pipeline";
import { UNIT as ARCH_SUBSYSTEMS } from "./units/arch__subsystems";
import { UNIT as ARCH_COOKBOOK } from "./units/arch__cookbook";
import { UNIT as REFERENCE_CLI_CONFIG } from "./units/reference__cli-config";
import { UNIT as REFERENCE_POSITIONING } from "./units/reference__positioning";
import { UNIT as REFERENCE_COMPARE } from "./units/reference__compare";

export { GLOSSARY_TERMS, type GlossaryTerm } from "./units/reference__glossary";
export { GUIDE_SECTIONS, GUIDE_LEAVES, GUIDE_ROOT, type GuideSectionKey, type GuideSectionDef };

export const ONLINE_UNITS: CourseUnit[] = [
	INSTALL_DESKTOP_APP,
	INSTALL_WEB_UI,
	INSTALL_PROVIDERS,
	INSTALL_DESKTOP_UNINSTALL,
	INSTALL_NETWORK_PROXY,
	INSTALL_PUBLIC_DEPLOYMENT,
	INSTALL_VERSION_UPGRADE,
	PLUGINS_INDEX_SOURCE,
	REFERENCE_GLOSSARY,
	USE_CHAT_IMPORT,
	USE_MODES_PERMISSIONS,
	USE_SCHEDULE,
	USE_MEMORY_MCP,
	DEVELOP_FIRST_PLUGIN,
	DEVELOP_CONFIG,
	DEVELOP_TOOLS,
	DEVELOP_SERVICES_EVENTS,
	DEVELOP_CORDIS_BASICS,
	DEVELOP_ADVANCED_PATTERNS,
	DEVELOP_PUBLISH,
	DEVELOP_TESTING,
	PLUGINS_FIND_AND_VERIFY,
	PLUGINS_CLIENTS_AND_TOOLS,
	USE_PYTHON_SDK,
	USE_GITHUB_REVIEW,
	USE_COMPUTER_USE,
	ARCH_OVERVIEW,
	ARCH_TURN_LIFECYCLE,
	ARCH_REVERSIBLE_EFFECTS,
	ARCH_SEAMS,
	ARCH_TOOL_PIPELINE,
	ARCH_SUBSYSTEMS,
	ARCH_COOKBOOK,
	REFERENCE_CLI_CONFIG,
	REFERENCE_POSITIONING,
	REFERENCE_COMPARE,
];

export const ONLINE_UNIT_MAP: Map<string, CourseUnit> = new Map(ONLINE_UNITS.map((u) => [u.meta.unitId, u]));

export function findOnlineUnit(pathname: string): CourseUnit | undefined {
	const clean = pathname.replace(/^\/dsharness-guide\//, "").replace(/^\/+|\/+$/g, "");
	return ONLINE_UNIT_MAP.get(clean);
}

export const ONLINE_HUBS: GuideSectionDef[] = GUIDE_SECTIONS.filter((s) => s.hubStatus === "online");
export const ONLINE_HUB_MAP: Map<string, GuideSectionDef> = new Map(ONLINE_HUBS.map((h) => [h.slug, h]));

/** 已上线新 URL 全集（Wave 1+2+3+4：1 总览 + 6 导学 hub + 36 叶子 = 43 个） */
export const ONLINE_NEW_URLS: string[] = [
	GUIDE_ROOT.href,
	...ONLINE_HUBS.map((h) => h.hubHref),
	...ONLINE_UNITS.map((u) => u.meta.canonical),
];

export const ONLINE_NEW_URL_SET = new Set<string>(ONLINE_NEW_URLS);

/** 当前激活的 301 源路径集合（旧站未推送，恒为空；旧地址全部 410 下线） */
export const ACTIVE_301_PATHS = new Set<string>(
	LEGACY_GUIDE_REDIRECTS.filter((r) => r.active && r.status === 301).map((r) => r.path),
);

/** 全部已下线旧地址（410），不进入 sitemap 与站内链接 */
export const ACTIVE_410_PATHS = new Set<string>(LEGACY_GUIDE_ALL_PATHS);

/** 旧文档站全部下线，无 200 旧子页 */
export const LEGACY_200_CHILD_PATHS: string[] = [];
export const LEGACY_200_CHILD_SET = new Set<string>(LEGACY_200_CHILD_PATHS);

const STATIC_200_INTERNAL = new Set([
	"/",
	"/plugins/",
	"/troubleshooting/",
	"/start/",
	"/l0/",
	"/l0plus/",
	"/releases/",
	"/evaluation/",
	"/about/",
	"/inspect/",
	"/play/",
	"/blog/",
	"/trace/",
	"/dsh-plugin-index/",
	"/index.json",
	"/top-rank.json",
	"/sitemap.xml",
]);

/**
 * 判断 href 是否指向当前直接返回 200（或外部链接）的地址。
 * 用于 hub 速查表与总览页：指向未上线叶子或已 301 旧地址的内部链接不输出 <a>，改输出纯文本，保证内链全 200。
 */
export function isDirect200Href(href: string): boolean {
	if (!href) return false;
	let path = href;
	if (href.startsWith("https://www.agidsh.com")) path = href.slice("https://www.agidsh.com".length) || "/";
	else if (href.startsWith("http://") || href.startsWith("https://")) return true; // 外部官方链接
	if (path.startsWith("#")) return true;
	if (!path.startsWith("/")) return false;
	const pure = path.split("#")[0].split("?")[0];
	const withSlash = pure.endsWith("/") || /\.[a-z0-9]+$/i.test(pure) ? pure : pure + "/";
	if (ONLINE_NEW_URL_SET.has(withSlash) || LEGACY_200_CHILD_SET.has(withSlash)) return true;
	if (STATIC_200_INTERNAL.has(withSlash) || STATIC_200_INTERNAL.has(pure)) return true;
	if (withSlash === "/plugins/" || withSlash.startsWith("/plugins/scene/")) return true;
	if (withSlash.startsWith("/troubleshooting/")) return true;
	return false;
}

export const IMAGE_MAP: Record<string, { src: string; width: number; height: number }> = {
	"main-window": { src: "/dsh/course/install/desktop-app/main-window.webp", width: 1280, height: 815 },
	"plugins-installed": { src: "/dsh/course/install/desktop-app/plugins-installed.webp", width: 1280, height: 815 },
	"discover-empty": { src: "/dsh/course/install/desktop-app/discover-empty.webp", width: 1280, height: 815 },
	"discover-format-error": { src: "/dsh/course/install/desktop-app/discover-format-error.webp", width: 1280, height: 815 },
	"market-discover-list": { src: "/dsh/course/install/desktop-app/market-discover-list.webp", width: 1012, height: 776 },
	"market-add-dialog": { src: "/dsh/course/install/desktop-app/market-add-dialog.webp", width: 478, height: 361 },
	"market-detail-readme": { src: "/dsh/course/install/desktop-app/market-detail-readme.webp", width: 1012, height: 768 },
	"market-install-confirm": { src: "/dsh/course/install/desktop-app/market-install-confirm.webp", width: 480, height: 323 },
	"update-card": { src: "/dsh/course/install/desktop-app/update-card.webp", width: 576, height: 180 },
	"update-dropdown": { src: "/dsh/course/install/desktop-app/update-dropdown.webp", width: 576, height: 205 },
	"nightly-risk-dialog": { src: "/dsh/course/install/desktop-app/nightly-risk-dialog.webp", width: 384, height: 212 },
	"about-dialog": { src: "/dsh/course/install/desktop-app/about-dialog.webp", width: 381, height: 174 },
	"dsh-command-dialog": { src: "/dsh/course/install/desktop-app/dsh-command-dialog.webp", width: 384, height: 251 },
	"tray-menu": { src: "/dsh/course/install/desktop-app/tray-menu.webp", width: 240, height: 152 },
	"app-menu": { src: "/dsh/course/install/desktop-app/app-menu.webp", width: 267, height: 277 },
	"version-update-card": { src: "/dsh/course/install/version-upgrade/version-update-card.webp", width: 576, height: 174 },
	"manual-update-check-dialog": { src: "/dsh/course/install/version-upgrade/manual-update-check-dialog.webp", width: 384, height: 176 },
	"import-settings-entry": { src: "/dsh/course/use/chat-import/import-settings-entry.webp", width: 576, height: 198 },
	"import-account-dialog": { src: "/dsh/course/use/chat-import/import-account-dialog.webp", width: 421, height: 445 },
	"import-zip-dialog": { src: "/dsh/course/use/chat-import/import-zip-dialog.webp", width: 421, height: 445 },
	"preset-cards-settings": { src: "/dsh/course/use/modes-permissions/preset-cards-settings.webp", width: 576, height: 792 },
	"code-work-view-toggle": { src: "/dsh/course/use/modes-permissions/code-work-view-toggle.webp", width: 576, height: 78 },
	"composer-mode-menu": { src: "/dsh/course/use/modes-permissions/composer-mode-menu.webp", width: 326, height: 328 },
	"composer-perm-menu": { src: "/dsh/course/use/modes-permissions/composer-perm-menu.webp", width: 176, height: 134 },
	"full-access-confirm": { src: "/dsh/course/use/modes-permissions/full-access-confirm.webp", width: 439, height: 246 },
	"perm-default-dropdown": { src: "/dsh/course/use/modes-permissions/perm-default-dropdown.webp", width: 576, height: 207 },
	"schedule-page-tabs": { src: "/dsh/course/use/schedule/schedule-page-tabs.webp", width: 998, height: 137 },
	"schedule-new-menu": { src: "/dsh/course/use/schedule/schedule-new-menu.webp", width: 148, height: 98 },
	"schedule-manual-form": { src: "/dsh/course/use/schedule/schedule-manual-form.webp", width: 442, height: 748 },
	"schedule-target-menu": { src: "/dsh/course/use/schedule/schedule-target-menu.webp", width: 452, height: 226 },
	"schedule-repeat-menu": { src: "/dsh/course/use/schedule/schedule-repeat-menu.webp", width: 440, height: 346 },
	"alpha-session-modes": { src: "/dsh/course/use/modes-permissions/alpha-session-modes.webp", width: 828, height: 804 },
	"alpha-modes-advanced": { src: "/dsh/course/use/modes-permissions/alpha-modes-advanced.webp", width: 828, height: 804 },
	"alpha-modes-enabled": { src: "/dsh/course/use/modes-permissions/alpha-modes-enabled.webp", width: 828, height: 804 },
	"alpha-mode-picker": { src: "/dsh/course/use/modes-permissions/alpha-mode-picker.webp", width: 830, height: 253 },
	"alpha-settings-version": { src: "/dsh/course/install/version-upgrade/alpha-settings-version.webp", width: 828, height: 372 },
	"alpha-plugin-index-detail": { src: "/dsh/course/plugins/index-source/alpha-plugin-index-detail.webp", width: 940, height: 745 },
	"alpha-index-dialog": { src: "/dsh/course/plugins/index-source/alpha-index-dialog.webp", width: 489, height: 307 },
	"alpha-discover-index": { src: "/dsh/course/plugins/index-source/alpha-discover-index.webp", width: 1125, height: 470 },
	"alpha-schedule-recommend": { src: "/dsh/course/use/schedule/alpha-schedule-recommend.webp", width: 1020, height: 885 },
	"alpha-schedule-repeat": { src: "/dsh/course/use/schedule/alpha-schedule-repeat.webp", width: 541, height: 880 },

	"plugins-installed-tab": { src: "/dsh/course/plugins/find-and-verify/plugins-installed-tab.webp", width: 1062, height: 790 },
	"plugins-discover-tab": { src: "/dsh/course/plugins/find-and-verify/plugins-discover-tab.webp", width: 1062, height: 790 },
	"w3-hello-loaded": { src: "/dsh/course/develop/first-plugin/w3-hello-loaded.webp", width: 980, height: 186 },
	"w3-config-applied": { src: "/dsh/course/develop/config/w3-config-applied.webp", width: 980, height: 186 },
	"w3-config-error": { src: "/dsh/course/develop/config/w3-config-error.webp", width: 980, height: 290 },
	"w3-tool-registered": { src: "/dsh/course/develop/tools/w3-tool-registered.webp", width: 980, height: 238 },
	"w3-service-events": { src: "/dsh/course/develop/services-events/w3-service-events.webp", width: 980, height: 316 },
	"w3-profile-add": { src: "/dsh/course/develop/publish/w3-profile-add.webp", width: 980, height: 316 },
	"w3-engines-reject": { src: "/dsh/course/develop/publish/w3-engines-reject.webp", width: 980, height: 420 },
	"w3-node-test": { src: "/dsh/course/develop/testing/w3-node-test.webp", width: 980, height: 264 },
	"w3-urlmeta": { src: "/dsh/course/develop/tools/w3-urlmeta.webp", width: 980, height: 316 },
};

export const UNIT_INTRO: Record<string, string> = {
	"install/desktop-app":
		"DeepSeek Harness 官方桌面客户端把界面窗口、后台本地服务、终端命令与插件运行包组合在一起，内置运行时与共享数据目录，关窗默认转入托盘而非退出进程。",
	"install/web-ui":
		"Web UI 形态通过命令行启动本地 Web 服务并在浏览器中使用，默认监听 127.0.0.1 的 3080 端口，需要系统已有 Node 环境并在启动后手动选择工作区。",
	"install/providers":
		"模型提供商决定客户端把对话与工具请求发往哪个接口与模型，API 密钥写入主目录凭据文件，接口地址与协议参数写入对应 profile 的配置补丁文件。",
	"install/desktop-uninstall":
		"卸载桌面客户端包含移除终端命令注册、完全退出后台进程与运行系统卸载器三步，默认保留 ~/.dsh 会话主目录，清理残留目录前需区分共享数据与壳缓存。",
	"plugins/index-source":
		"插件索引源是一个符合官方格式约定、可通过 https 直接读取的 JSON 文件地址，客户端在发现页读取它的版本与来源信息并在确认后拉取插件包。",
	"reference/glossary":
		"本表整理 DeepSeek Harness 核心术语与配置字段的白描定义，覆盖能力接口、作用域、轮次与目标、主目录与 profile、插件与索引格式五类概念。",
	"install/network-proxy":
		"网络代理指南依据官方网络代理文档与 0.3.0-rc.5 本机实测，说明代理环境变量注入规则、项目与主目录 .env 的边界、无效 HTTP_PROXY 的报错原因，以及 0.4.1-alpha.1 的遥测开关变量与各启动入口的代理读取方式。",
	"install/public-deployment":
		"公网部署指南结合官方 web-server 文档与 0.3.0-rc.5 实测，说明反向代理与 Host 白名单、启动令牌与 cookie 绑定、公网暴露前后的检查项以及不支持的通配监听与 TLS 参数组合。",
	"install/version-upgrade":
		"版本升级指南对照桌面端 0.4.0-rc.2 安装包与 0.4.1-alpha.1 官方文档，说明正式版与开发版渠道、每日构建解锁条件、检查更新差异、重启前任务收尾规则与版本回退边界。",
	"use/chat-import":
		"导入官方 DeepSeek 网页版聊天记录指南：对照官方导入指南与桌面端实机截图，说明从账号导入和上传 ZIP 两条路径、格式版本要求和导入上限、内容过滤边界，以及 0.4.1-alpha.1 的续聊模式选择与聊天模式自动启用规则。",
	"use/modes-permissions":
		"运行模式与权限指南对照 0.4.1-alpha.1 官方预设声明与设置页文档，说明智能体、聊天、传统三种内置会话模式的工具差异、高级设置开关规则、三档权限预设与审批语义、完全权限确认弹窗及逐会话回放保留规则。",
	"use/schedule":
		"定时提醒指南结合官方 schedule 文档与桌面端实机自动化任务页，说明哪些模式能建提醒、手动创建表单字段、八类重复周期、宿主运行前提与至少一次语义边界，并对照 0.4.1-alpha.1 的字段改名与提醒工具分布。",
	"use/memory-mcp":
		"记忆 MCP 指南依据官方记忆 MCP 文档与 0.3.0-rc.5 隔离环境实测，说明三份参考 overlay 的启用方式、工具命名、子进程凭据与 DSH_ 环境变量剥离、JSONL 存储位置、断线重连与生命周期边界。",

	"develop/first-plugin":
		"第一个插件指南按官方第一个插件教程与 Cordis 教程，对照 0.4.1-alpha.1 说明插件目录、package.json 入口、apply 契约、effect 清理与插件加载的验证方式。",
	"develop/config":
		"插件配置指南依据官方 Config 类型与 Schemastery 声明，说明默认值、profile 与 cordis.patch.yml 覆盖顺序、非法配置被拒绝的报错形态，以及热替换边界。",
	"develop/tools":
		"自定义工具指南对照官方 defineTool 契约与本地复现日志，说明参数 schema、执行函数与副作用清理，并界定 url-meta 工具核心离线夹具复现与真实外网抓取的差别。",
	"develop/services-events":
		"服务与事件指南围绕 ctx.provide、Service 类与 inject 依赖注入，拆解 Cordis 事件与持久化会话事件的分层，以及 emit、bail、serial、waterfall 四种分发方式。",
	"develop/cordis-basics":
		"Cordis 基础练习按官方七章教程与无密钥临时目录启动器，说明副作用与插件句柄卸载、cordis.yml 的 id 与 disabled 字段、PENDING 诊断以及上下文扩展和隔离。",
	"develop/advanced-patterns":
		"进阶模式指南依据官方 practice 文档与源码 seam，说明三角色接缝、LLM 适配器 StreamChunk 协议与 LlmError、环境变量凭据写法，以及动态 Cordis 插件加载边界。",
	"develop/publish":
		"插件打包发布指南对照官方 bundle 与 profile 文档，说明 dsh.bundle.patch 与 dsh.profile.bundles 两种清单、engines.dsh 版本拒绝记录，以及源码安装的构建授权边界。",
	"develop/testing":
		"插件测试指南按官方测试命令清单与本地 node --test 输出，说明 test、coverage、e2e、expected、bench、snapshot 与 web 各自入口，以及真实连接和 teardown 的要求。",
	"plugins/find-and-verify":
		"插件发现页与来源核验指南依据官方插件索引文档与桌面端脱敏截图，说明自定义插件索引开关、URL 与 format 1 规则、安装确认框核对，以及目录 JSON 与索引的分工。",
	"plugins/clients-and-tools":
		"社区客户端与工具仓库对照基于 2026-12-25 GitHub REST API 对 32 个仓库的逐项核对，记录 31 项成功与 1 项 404，按许可、推送时间与官方索引来源核验边界陈述。",

	"use/python-sdk":
		"Python SDK 指南依据官方软件开发工具包文档与固定版本源码，说明原生运行时安装、同步调用上下文管理器、极简配置组合的工具权限边界、补丁挂载方式与会话日志落盘位置。",
	"use/github-review":
		"GitHub 评审指南依据官方评审回调文档与固定版本源码，说明签名密钥生成、实验插件安装、隔离监听端点、拉取请求状态匹配规则、只读评审会话预设与响应语义边界。",
	"use/computer-use":
		"Computer Use 指南依据官方键鼠控制与 MCP 文档，说明默认开启状态、系统权限与平台范围、按会话应用授权、三项偏好设置与独立 MCP 服务的同意环境变量边界。",
	"arch/overview":
		"架构总览依据官方架构文档与包目录，说明一切皆插件的运行时结构、Cordis 与 profile 组合包、核心 ctx 键、三个事件域以及 Node、Python SDK 与 Electron 桌面端入口。",
	"arch/turn-lifecycle":
		"一轮对话执行流程依据官方 Agent 生命周期文档，说明轮次与步骤边界、从排队唤醒到轮次结束的事件序列、流式输出与失败重试记录，以及工具流水线与停机检查点。",
	"arch/reversible-effects":
		"Cordis 可逆效应指南依据官方入门与生命周期教程，说明 ctx 服务容器与 inject 依赖、effect 与 disposer 契约、五种事件分发模式、Fiber 状态机与热替换清理顺序。",
	"arch/seams":
		"能力 seam 指南依据官方接缝文档与术语表，说明服务声明、提供方与消费方三角色，shell 与文件系统共享执行世界，以及上下文键与策略注册的分工边界。",
	"arch/tool-pipeline":
		"工具流水线指南依据官方工具执行管线文档，说明从工具调用、预执行、单调守卫到执行、后处理与结果返回的节点顺序，以及策略拦截与并发安全边界。",
	"arch/subsystems":
		"子系统清单指南依据官方子系统与会话格式文档，说明核心分组、会话全文搜索、Session 格式写入器单一真源与迁移链、消息派生与持久化目录，并给出按问题定位子系统的方法。",
	"arch/cookbook":
		"扩展开发手册依据官方扩展手册与添加包文档，说明按修改目标定位扩展点、五类扩展形态、workspace 包逐文件清单与 README 门禁。",
	"reference/cli-config":
		"命令行与配置字段速查依据官方命令行帮助与插件配置目录，按启动器、子命令、Web 监听与包字段分组，标明补丁叠加、信任围栏与配置目录的生成校验边界。",
	"reference/positioning":
		"定位与边界指南依据官方 README、官网与桌面端文档，梳理开源智能体框架定位、开发者预览声明、三类运行入口、桌面壳前置条件以及共享目录与更新中断等事实。",
	"reference/compare":
		"机制事实对照依据 DSH、Claude Code 与 Codex 三家官方公开文档，按扩展底座、常驻上下文、配置文件、权限控制与 MCP 入口对比可核验机制，不做主观结论。",
};

export const HUB_SEO: Partial<Record<GuideSectionKey, { description: string; lead: string }>> & Record<"install" | "plugins" | "use" | "develop" | "arch" | "reference", { description: string; lead: string }> = {
	arch: {
		description:
			"运行机制与架构导学：汇总官方架构、Agent 生命周期、Cordis 入门与教程、能力 seam、工具执行流水线、子系统与扩展手册的可核对事实，逐项标注对应版本与机制边界。",
		lead:
			"本页按从运行时结构到扩展点的顺序整理源码包地图与问题路线表。表中链接指向架构主题页或官方原文。",
	},
	install: {
		description:
			"安装与配置导学：汇总官方桌面客户端 0.4.0-rc.2 三平台直链与系统要求、内置运行时、Web UI 端口与首次工作区配置、模型接口凭据位置与卸载数据边界。",
		lead:
			"本页汇总安装形态、下载渠道、内置运行时、目录分工与模型配置的可核对事实。先在下表对照各系统与部署形态的参数，再进入下方主题页查看操作步骤与报错排查。",
	},
	plugins: {
		description:
			"插件与索引导学：给出本站插件精选、场景分类、L0 静态体检与索引源实时口径，说明桌面端「发现」页官方 format 1 索引格式、来源确认机制，以及本站提供的官方格式市场索引与目录 JSON 各自用途。",
		lead:
			"本页把插件目录的实时统计、精选复核口径与桌面客户端「发现」页的索引机制放在一起对照。要在桌面端发现页直接添加索引源，应使用本站已提供的官方 format 1 市场索引；目录 JSON 仅作统计浏览用途。",
	},
	develop: {
		description:
			"插件开发导学：按目录入口、配置 Schema、工具注册、服务与事件、Cordis 基础、打包安装与测试命令整理官方开发文档与本地核对日志，逐项标注版本、实跑结论与边界。",
		lead:
			"本页按插件工程的实际顺序整理目录入口、配置 Schema、工具注册、服务与事件、Cordis 基础、进阶模式、打包安装与测试命令的速查参数。表格链接指向开发主题页或固定 commit 官方原文，其余条目以速查参数说明呈现。",
	},
	use: {
		description:
			"日常使用导学：汇总聊天记录导入、运行模式预设与权限范围、自动化定时提醒和记忆 MCP 接入的界面文案与边界。",
		lead:
			"本页按日常操作顺序整理导入、模式、权限、定时与记忆 MCP 的关键参数与边界。表格中链接指向对应主题页或固定 commit 官方原文，其余条目以速查参数说明呈现。",
	},
	reference: {
		description:
			"速查与术语导学：提供 40 条核心术语全表、命令行与配置字段速查、官方定位与边界，以及 DSH、Claude Code 与 Codex 三方机制的事实对照。",
		lead:
			"本页是速查手册：术语与硬参数速查表、命令行与配置字段速查、官方定位与边界，以及三方机制的事实对照。",
	},
};
