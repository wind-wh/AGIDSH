import type { CourseUnit } from "./course-unit";
import { GUIDE_SECTIONS, GUIDE_LEAVES, GUIDE_ROOT, type GuideSectionKey, type GuideSectionDef } from "./guide-ia";
import { LEGACY_GUIDE_REDIRECTS } from "./legacy-redirects";
import { VOLUMES, VOLUME_KEYS } from "../guide-volumes";

import { UNIT as INSTALL_DESKTOP_APP } from "./units/install__desktop-app";
import { UNIT as INSTALL_DESKTOP_UNINSTALL } from "./units/install__desktop-uninstall";
import { UNIT as INSTALL_PROVIDERS } from "./units/install__providers";
import { UNIT as INSTALL_WEB_UI } from "./units/install__web-ui";
import { UNIT as PLUGINS_INDEX_SOURCE } from "./units/plugins__index-source";
import { UNIT as REFERENCE_GLOSSARY, GLOSSARY_TERMS } from "./units/reference__glossary";

export { GLOSSARY_TERMS, type GlossaryTerm } from "./units/reference__glossary";
export { GUIDE_SECTIONS, GUIDE_LEAVES, GUIDE_ROOT, type GuideSectionKey, type GuideSectionDef };

export const ONLINE_UNITS: CourseUnit[] = [
	INSTALL_DESKTOP_APP,
	INSTALL_WEB_UI,
	INSTALL_PROVIDERS,
	INSTALL_DESKTOP_UNINSTALL,
	PLUGINS_INDEX_SOURCE,
	REFERENCE_GLOSSARY,
];

export const ONLINE_UNIT_MAP: Map<string, CourseUnit> = new Map(ONLINE_UNITS.map((u) => [u.meta.unitId, u]));

export function findOnlineUnit(pathname: string): CourseUnit | undefined {
	const clean = pathname.replace(/^\/dsharness-guide\//, "").replace(/^\/+|\/+$/g, "");
	return ONLINE_UNIT_MAP.get(clean);
}

export const ONLINE_HUBS: GuideSectionDef[] = GUIDE_SECTIONS.filter((s) => s.hubStatus === "online");
export const ONLINE_HUB_MAP: Map<string, GuideSectionDef> = new Map(ONLINE_HUBS.map((h) => [h.slug, h]));

/** Wave 1 已上线新 URL 全集（1 总览 + 3 导学 hub + 6 叶子 = 10 个） */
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

/** 仍未激活跳转、保持 200 的旧子页规范路径（42 个） */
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
};

export const HUB_SEO: Record<"install" | "plugins" | "reference", { description: string; lead: string }> = {
	install: {
		description:
			"安装与配置导学：汇总官方桌面客户端 0.3.0-rc.5 各平台直链与系统要求、内置运行时、Web UI 端口与首次工作区配置、模型接口凭据位置与卸载数据边界，逐项标注核对日期与出处。",
		lead:
			"本页汇总安装形态、下载渠道、内置运行时、目录分工与模型配置的可核对事实。先在下表对照各系统与部署形态的参数，再进入本波已上线的四篇叶子页查看操作步骤与报错排查。",
	},
	plugins: {
		description:
			"插件与索引导学：给出本站插件精选、场景分类、L0 静态体检与索引源实时口径，说明桌面端「发现」页索引 JSON 格式与来源确认机制，并解释本站目录 JSON 当前字段与官方格式差异。",
		lead:
			"本页把插件目录的实时统计、精选复核口径与桌面客户端「发现」页的索引机制放在一起对照。阅读索引格式说明时，请先看本站索引 JSON 兼容性核对结果，避免直接把目录 JSON 当作发现页源。",
	},
	reference: {
		description:
			"速查与术语导学：提供 40 条核心术语全表与按组速查入口，列出官方固定 commit 文档来源、事实核对方法与案例外部资料采信规则，并说明原实战深入卷各篇在重排期间的查阅位置。",
		lead:
			"本页承担速查与出处核对入口：一是术语与硬参数速查表，二是官方固定版本来源清单与核对方法。原「实战深入」卷的各篇整理稿在重排完成前仍按原地址保留，可从本页下方直达。",
	},
};
