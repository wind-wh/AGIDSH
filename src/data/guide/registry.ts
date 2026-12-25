import type { CourseUnit } from "./course-unit";
import { GUIDE_SECTIONS, GUIDE_LEAVES, GUIDE_ROOT, type GuideSectionKey, type GuideSectionDef } from "./guide-ia";
import { LEGACY_GUIDE_REDIRECTS } from "./legacy-redirects";
import { VOLUMES, VOLUME_KEYS } from "../guide-volumes";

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
];

export const ONLINE_UNIT_MAP: Map<string, CourseUnit> = new Map(ONLINE_UNITS.map((u) => [u.meta.unitId, u]));

export function findOnlineUnit(pathname: string): CourseUnit | undefined {
	const clean = pathname.replace(/^\/dsharness-guide\//, "").replace(/^\/+|\/+$/g, "");
	return ONLINE_UNIT_MAP.get(clean);
}

export const ONLINE_HUBS: GuideSectionDef[] = GUIDE_SECTIONS.filter((s) => s.hubStatus === "online");
export const ONLINE_HUB_MAP: Map<string, GuideSectionDef> = new Map(ONLINE_HUBS.map((h) => [h.slug, h]));

/** 已上线新 URL 全集（Wave 1+2：1 总览 + 4 导学 hub + 13 叶子 = 18 个） */
export const ONLINE_NEW_URLS: string[] = [
	GUIDE_ROOT.href,
	...ONLINE_HUBS.map((h) => h.hubHref),
	...ONLINE_UNITS.map((u) => u.meta.canonical),
];

export const ONLINE_NEW_URL_SET = new Set<string>(ONLINE_NEW_URLS);

/** 当前激活的 301 源路径集合 */
export const ACTIVE_301_PATHS = new Set<string>(
	LEGACY_GUIDE_REDIRECTS.filter((r) => r.active && r.status === 301).map((r) => r.path),
);

export const ACTIVE_410_PATHS = new Set<string>(
	LEGACY_GUIDE_REDIRECTS.filter((r) => r.active && r.status === 410).map((r) => r.path),
);

/** 仍未激活跳转、保持 200 的旧子页规范路径（Wave 1+2 之后剩 36 个） */
export const LEGACY_200_CHILD_PATHS: string[] = VOLUME_KEYS.flatMap((vk) =>
	VOLUMES[vk].pages
		.map((p) => `/dsharness-guide/${vk}/${p.slug}/`)
		.filter((p) => !ACTIVE_301_PATHS.has(p)),
);
export const LEGACY_200_CHILD_SET = new Set<string>(LEGACY_200_CHILD_PATHS);

const STATIC_200_INTERNAL = new Set([
	"/",
	"/plugins/",
	"/troubleshooting/",
	"/start/",
	"/l0/",
	"/releases/",
	"/evaluation/",
	"/about/",
	"/inspect/",
	"/play/",
	"/blog/",
	"/ai-news/",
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
	"main-window": { src: "/dsh/course/install/desktop-app/main-window.webp", width: 1280, height: 822 },
	"plugins-installed": { src: "/dsh/course/install/desktop-app/plugins-installed.webp", width: 1280, height: 822 },
	"discover-empty": { src: "/dsh/course/install/desktop-app/discover-empty.webp", width: 1280, height: 822 },
	"discover-format-error": { src: "/dsh/course/install/desktop-app/discover-format-error.webp", width: 1280, height: 822 },
	"market-discover-list": { src: "/dsh/course/install/desktop-app/market-discover-list.webp", width: 1384, height: 880 },
	"market-add-dialog": { src: "/dsh/course/install/desktop-app/market-add-dialog.webp", width: 543, height: 410 },
	"market-detail-readme": { src: "/dsh/course/install/desktop-app/market-detail-readme.webp", width: 1384, height: 880 },
	"market-install-confirm": { src: "/dsh/course/install/desktop-app/market-install-confirm.webp", width: 524, height: 358 },
	"update-card": { src: "/dsh/course/install/desktop-app/update-card.webp", width: 575, height: 190 },
	"update-dropdown": { src: "/dsh/course/install/desktop-app/update-dropdown.webp", width: 572, height: 218 },
	"nightly-risk-dialog": { src: "/dsh/course/install/desktop-app/nightly-risk-dialog.webp", width: 375, height: 216 },
	"about-dialog": { src: "/dsh/course/install/desktop-app/about-dialog.webp", width: 352, height: 164 },
	"dsh-command-dialog": { src: "/dsh/course/install/desktop-app/dsh-command-dialog.webp", width: 305, height: 229 },
	"tray-menu": { src: "/dsh/course/install/desktop-app/tray-menu.webp", width: 300, height: 185 },
	"app-menu": { src: "/dsh/course/install/desktop-app/app-menu.webp", width: 253, height: 249 },
	"version-update-card": { src: "/dsh/course/install/version-upgrade/version-update-card.webp", width: 555, height: 173 },
	"manual-update-check-dialog": { src: "/dsh/course/install/version-upgrade/manual-update-check-dialog.webp", width: 388, height: 184 },
	"import-settings-entry": { src: "/dsh/course/use/chat-import/import-settings-entry.webp", width: 555, height: 205 },
	"import-account-dialog": { src: "/dsh/course/use/chat-import/import-account-dialog.webp", width: 428, height: 456 },
	"import-zip-dialog": { src: "/dsh/course/use/chat-import/import-zip-dialog.webp", width: 428, height: 456 },
	"preset-cards-settings": { src: "/dsh/course/use/modes-permissions/preset-cards-settings.webp", width: 585, height: 748 },
	"code-work-view-toggle": { src: "/dsh/course/use/modes-permissions/code-work-view-toggle.webp", width: 558, height: 62 },
	"composer-mode-menu": { src: "/dsh/course/use/modes-permissions/composer-mode-menu.webp", width: 342, height: 400 },
	"composer-perm-menu": { src: "/dsh/course/use/modes-permissions/composer-perm-menu.webp", width: 170, height: 180 },
	"full-access-confirm": { src: "/dsh/course/use/modes-permissions/full-access-confirm.webp", width: 452, height: 256 },
	"perm-default-dropdown": { src: "/dsh/course/use/modes-permissions/perm-default-dropdown.webp", width: 536, height: 214 },
	"schedule-page-tabs": { src: "/dsh/course/use/schedule/schedule-page-tabs.webp", width: 485, height: 140 },
	"schedule-new-menu": { src: "/dsh/course/use/schedule/schedule-new-menu.webp", width: 188, height: 122 },
	"schedule-manual-form": { src: "/dsh/course/use/schedule/schedule-manual-form.webp", width: 522, height: 850 },
	"schedule-target-menu": { src: "/dsh/course/use/schedule/schedule-target-menu.webp", width: 462, height: 186 },
	"schedule-repeat-menu": { src: "/dsh/course/use/schedule/schedule-repeat-menu.webp", width: 468, height: 474 },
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
		"网络代理指南依据官方网络代理文档与 0.3.0-rc.5 本机实测，说明代理环境变量注入规则、项目与主目录 .env 的边界、无效 HTTP_PROXY 的报错原因以及各启动入口如何读取代理设置。",
	"install/public-deployment":
		"公网部署指南结合官方 web-server 文档与 0.3.0-rc.5 实测，说明反向代理与 Host 白名单、启动令牌与 cookie 绑定、公网暴露前后的检查项以及不支持的通配监听与 TLS 参数组合。",
	"install/version-upgrade":
		"版本升级指南对照 0.3.0-rc.5 实机更新卡片与 npm 发布标签，说明检查更新对话框、更新渠道 nightly 与稳定通道的区别、版本回退与残留清理边界，以及插件句柄收尾时的注意事项。",
	"use/chat-import":
		"导入官方 DeepSeek 网页版聊天记录指南：对照 0.3.0-rc.5 实机对话框与插件 README，说明从账号导入和上传 ZIP 两条路径、格式版本要求和导入上限、内容过滤边界，以及导入后首轮前的模式选择。",
	"use/modes-permissions":
		"运行模式与权限指南对照 0.3.0-rc.5 官方预设补丁与实机界面，说明五种内置 Agent 模式差异、代码工作视图开关影响、三档权限预设与审批语义、完全权限确认弹窗，以及逐会话权限回放与工作区边界。",
	"use/schedule":
		"定时提醒指南结合官方 schedule 文档与 0.3.0-rc.5 实机自动化任务页，说明哪些模式能建提醒、手动创建表单字段、八类重复周期与执行位置、宿主运行前提、收件箱投递与至少一次语义边界。",
	"use/memory-mcp":
		"记忆 MCP 指南依据官方记忆 MCP 文档与 0.3.0-rc.5 隔离环境实测，说明三份参考 overlay 的启用方式、工具命名、子进程凭据与 DSH_ 环境变量剥离、JSONL 存储位置、断线重连与生命周期边界。",
};

export const HUB_SEO: Partial<Record<GuideSectionKey, { description: string; lead: string }>> & Record<"install" | "plugins" | "use" | "reference", { description: string; lead: string }> = {
	install: {
		description:
			"安装与配置导学：汇总官方桌面客户端 0.3.0-rc.5 各平台直链与系统要求、内置运行时、Web UI 端口与首次工作区配置、模型接口凭据位置与卸载数据边界，逐项标注核对日期与出处。",
		lead:
			"本页汇总安装形态、下载渠道、内置运行时、目录分工与模型配置的可核对事实。先在下表对照各系统与部署形态的参数，再进入本波已上线的四篇叶子页查看操作步骤与报错排查。",
	},
	plugins: {
		description:
			"插件与索引导学：给出本站插件精选、场景分类、L0 静态体检与索引源实时口径，说明桌面端「发现」页官方 format 1 索引格式、来源确认机制，以及本站提供的官方格式市场索引与目录 JSON 各自用途。",
		lead:
			"本页把插件目录的实时统计、精选复核口径与桌面客户端「发现」页的索引机制放在一起对照。要在桌面端发现页直接添加索引源，应使用本站已提供的官方 format 1 市场索引；目录 JSON 仅作统计浏览用途。",
	},
	use: {
		description:
			"日常使用导学：汇总聊天记录导入、运行模式预设与权限范围、自动化定时提醒和记忆 MCP 接入的可核对事实，逐条标注桌面端 0.3.0-rc.5 界面文案、官方出处与实测边界。",
		lead:
			"本页按日常操作顺序整理导入、模式、权限、定时与记忆 MCP 的关键参数与边界。表格中链接只指向本波已上线的叶子课件，未上线条目以纯文本保留。",
	},
	reference: {
		description:
			"速查与术语导学：提供 40 条核心术语全表与按组速查入口，列出官方固定 commit 文档来源、事实核对方法与案例外部资料采信规则，并说明原实战深入卷各篇在重排期间的查阅位置。",
		lead:
			"本页承担速查与出处核对入口：一是术语与硬参数速查表，二是官方固定版本来源清单与核对方法。原「实战深入」卷的各篇整理稿在重排完成前仍按原地址保留，可从本页下方直达。",
	},
};
