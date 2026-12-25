/**
 * 旧指南 URL 迁移映射（16 号方案第 4 章）与统一解析纯函数。
 * 2026-12-25 策略变更：旧文档站从未对外推送，撤销全部 301 与旧页 200，
 * 全部 63 个旧地址统一返回 410 Gone 下线；映射表仅保留供离线审计（options.all）。
 * /dsharness-guide/reference/ 为原地保留的新版速查导学 hub，不在旧地址下线集合内。
 */

export interface LegacyRedirectRule {
	kind: "child" | "volume-root";
	key: string;
	path: string;
	status: 301 | 410;
	target: string | null;
	/** 对应承接页上线波次（1-4）；未激活时旧页仍 200 */
	activeWave: number;
	active: boolean;
	noteZh: string;
	fallbackStatus?: 410;
}

export interface LegacyResolveOptions {
	/** true 时忽略 active 开关返回映射结果（仅离线测试/审计使用） */
	all?: boolean;
}

export interface LegacyResolveResult {
	status: 301 | 410;
	location: string | null;
}

export const LEGACY_GUIDE_REDIRECTS: LegacyRedirectRule[] = 
[
  {
    "kind": "child",
    "key": "impression/01-index",
    "path": "/dsharness-guide/impression/01-index/",
    "status": 301,
    "target": "/dsharness-guide/reference/positioning/",
    "activeWave": 4,
    "active": false,
    "noteZh": "定位与边界合并"
  },
  {
    "kind": "child",
    "key": "impression/02-why-plugins",
    "path": "/dsharness-guide/impression/02-why-plugins/",
    "status": 301,
    "target": "/dsharness-guide/arch/overview/",
    "activeWave": 4,
    "active": false,
    "noteZh": "并入架构总览"
  },
  {
    "kind": "child",
    "key": "impression/03-compare",
    "path": "/dsharness-guide/impression/03-compare/",
    "status": 301,
    "target": "/dsharness-guide/reference/compare/",
    "activeWave": 4,
    "active": false,
    "noteZh": "改为机制事实对照表"
  },
  {
    "kind": "child",
    "key": "impression/04-what-it-does",
    "path": "/dsharness-guide/impression/04-what-it-does/",
    "status": 301,
    "target": "/dsharness-guide/reference/positioning/",
    "activeWave": 4,
    "active": false,
    "noteZh": "并入定位与边界页"
  },
  {
    "kind": "child",
    "key": "impression/05-quick-try",
    "path": "/dsharness-guide/impression/05-quick-try/",
    "status": 301,
    "target": "/dsharness-guide/install/web-ui/",
    "activeWave": 1,
    "active": false,
    "noteZh": "并入 Web UI 起步页"
  },
  {
    "kind": "child",
    "key": "impression/06-sources",
    "path": "/dsharness-guide/impression/06-sources/",
    "status": 301,
    "target": "/dsharness-guide/reference/",
    "activeWave": 1,
    "active": false,
    "noteZh": "一手出处并入速查导学页来源区"
  },
  {
    "kind": "child",
    "key": "quickstart/01-index",
    "path": "/dsharness-guide/quickstart/01-index/",
    "status": 301,
    "target": "/dsharness-guide/install/web-ui/",
    "activeWave": 1,
    "active": false,
    "noteZh": "并入 Web UI 起步页"
  },
  {
    "kind": "child",
    "key": "quickstart/02-providers",
    "path": "/dsharness-guide/quickstart/02-providers/",
    "status": 301,
    "target": "/dsharness-guide/install/providers/",
    "activeWave": 1,
    "active": false,
    "noteZh": "模型配置页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/03-network-proxy",
    "path": "/dsharness-guide/quickstart/03-network-proxy/",
    "status": 301,
    "target": "/dsharness-guide/install/network-proxy/",
    "activeWave": 2,
    "active": false,
    "noteZh": "网络代理页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/04-public-deployments",
    "path": "/dsharness-guide/quickstart/04-public-deployments/",
    "status": 301,
    "target": "/dsharness-guide/install/public-deployment/",
    "activeWave": 2,
    "active": false,
    "noteZh": "公网部署页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/05-deepseek-chat-import",
    "path": "/dsharness-guide/quickstart/05-deepseek-chat-import/",
    "status": 301,
    "target": "/dsharness-guide/use/chat-import/",
    "activeWave": 2,
    "active": false,
    "noteZh": "聊天导入页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/06-python-sdk",
    "path": "/dsharness-guide/quickstart/06-python-sdk/",
    "status": 301,
    "target": "/dsharness-guide/use/python-sdk/",
    "activeWave": 4,
    "active": false,
    "noteZh": "Python SDK 页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/07-github-review",
    "path": "/dsharness-guide/quickstart/07-github-review/",
    "status": 301,
    "target": "/dsharness-guide/use/github-review/",
    "activeWave": 4,
    "active": false,
    "noteZh": "GitHub 评审页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/08-schedule",
    "path": "/dsharness-guide/quickstart/08-schedule/",
    "status": 301,
    "target": "/dsharness-guide/use/schedule/",
    "activeWave": 2,
    "active": false,
    "noteZh": "定时提醒页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/09-mcp-memory",
    "path": "/dsharness-guide/quickstart/09-mcp-memory/",
    "status": 301,
    "target": "/dsharness-guide/use/memory-mcp/",
    "activeWave": 2,
    "active": false,
    "noteZh": "记忆 MCP 页重做承接"
  },
  {
    "kind": "child",
    "key": "quickstart/10-plugin-market",
    "path": "/dsharness-guide/quickstart/10-plugin-market/",
    "status": 301,
    "target": "/dsharness-guide/plugins/index-source/",
    "activeWave": 1,
    "active": false,
    "noteZh": "索引源添加与格式合并"
  },
  {
    "kind": "child",
    "key": "quickstart/11-desktop-app",
    "path": "/dsharness-guide/quickstart/11-desktop-app/",
    "status": 301,
    "target": "/dsharness-guide/install/desktop-app/",
    "activeWave": 1,
    "active": false,
    "noteZh": "桌面端样板课承接"
  },
  {
    "kind": "child",
    "key": "development/01-index",
    "path": "/dsharness-guide/development/01-index/",
    "status": 301,
    "target": "/dsharness-guide/develop/first-plugin/",
    "activeWave": 3,
    "active": false,
    "noteZh": "并入首个插件课"
  },
  {
    "kind": "child",
    "key": "development/02-first-plugin",
    "path": "/dsharness-guide/development/02-first-plugin/",
    "status": 301,
    "target": "/dsharness-guide/develop/first-plugin/",
    "activeWave": 3,
    "active": false,
    "noteZh": "首个插件页重做承接"
  },
  {
    "kind": "child",
    "key": "development/03-config",
    "path": "/dsharness-guide/development/03-config/",
    "status": 301,
    "target": "/dsharness-guide/develop/config/",
    "activeWave": 3,
    "active": false,
    "noteZh": "插件配置页重做承接"
  },
  {
    "kind": "child",
    "key": "development/04-tools",
    "path": "/dsharness-guide/development/04-tools/",
    "status": 301,
    "target": "/dsharness-guide/develop/tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "自定义工具页重做承接"
  },
  {
    "kind": "child",
    "key": "development/05-framework",
    "path": "/dsharness-guide/development/05-framework/",
    "status": 301,
    "target": "/dsharness-guide/develop/services-events/",
    "activeWave": 3,
    "active": false,
    "noteZh": "服务与事件页重做承接"
  },
  {
    "kind": "child",
    "key": "development/06-cordis-tutorial",
    "path": "/dsharness-guide/development/06-cordis-tutorial/",
    "status": 301,
    "target": "/dsharness-guide/develop/cordis-basics/",
    "activeWave": 3,
    "active": false,
    "noteZh": "Cordis 基础练习页承接"
  },
  {
    "kind": "child",
    "key": "development/07-practice",
    "path": "/dsharness-guide/development/07-practice/",
    "status": 301,
    "target": "/dsharness-guide/develop/advanced-patterns/",
    "activeWave": 3,
    "active": false,
    "noteZh": "进阶模式页重做承接"
  },
  {
    "kind": "child",
    "key": "development/08-publish",
    "path": "/dsharness-guide/development/08-publish/",
    "status": 301,
    "target": "/dsharness-guide/develop/publish/",
    "activeWave": 3,
    "active": false,
    "noteZh": "插件发布页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/01-index",
    "path": "/dsharness-guide/reference/01-index/",
    "status": 301,
    "target": "/dsharness-guide/arch/overview/",
    "activeWave": 4,
    "active": false,
    "noteZh": "并入架构总览"
  },
  {
    "kind": "child",
    "key": "reference/02-lifecycle",
    "path": "/dsharness-guide/reference/02-lifecycle/",
    "status": 301,
    "target": "/dsharness-guide/arch/turn-lifecycle/",
    "activeWave": 4,
    "active": false,
    "noteZh": "一轮生命周期页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/03-cordis",
    "path": "/dsharness-guide/reference/03-cordis/",
    "status": 301,
    "target": "/dsharness-guide/arch/reversible-effects/",
    "activeWave": 4,
    "active": false,
    "noteZh": "可逆效应页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/04-seams",
    "path": "/dsharness-guide/reference/04-seams/",
    "status": 301,
    "target": "/dsharness-guide/arch/seams/",
    "activeWave": 4,
    "active": false,
    "noteZh": "能力 seam 页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/05-tools",
    "path": "/dsharness-guide/reference/05-tools/",
    "status": 301,
    "target": "/dsharness-guide/arch/tool-pipeline/",
    "activeWave": 4,
    "active": false,
    "noteZh": "工具流水线页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/06-subsystems",
    "path": "/dsharness-guide/reference/06-subsystems/",
    "status": 301,
    "target": "/dsharness-guide/arch/subsystems/",
    "activeWave": 4,
    "active": false,
    "noteZh": "子系统页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/07-cookbook",
    "path": "/dsharness-guide/reference/07-cookbook/",
    "status": 301,
    "target": "/dsharness-guide/arch/cookbook/",
    "activeWave": 4,
    "active": false,
    "noteZh": "扩展手册页重做承接"
  },
  {
    "kind": "child",
    "key": "reference/08-tour",
    "path": "/dsharness-guide/reference/08-tour/",
    "status": 301,
    "target": "/dsharness-guide/arch/",
    "activeWave": 4,
    "active": false,
    "noteZh": "主线并入架构导学页速查表"
  },
  {
    "kind": "child",
    "key": "glossary/01-index",
    "path": "/dsharness-guide/glossary/01-index/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "glossary/02-foundations",
    "path": "/dsharness-guide/glossary/02-foundations/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "glossary/03-assembly",
    "path": "/dsharness-guide/glossary/03-assembly/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "glossary/04-work",
    "path": "/dsharness-guide/glossary/04-work/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "glossary/05-shapes",
    "path": "/dsharness-guide/glossary/05-shapes/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "glossary/06-confusions",
    "path": "/dsharness-guide/glossary/06-confusions/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "合并入可检索术语表"
  },
  {
    "kind": "child",
    "key": "cases/01-index",
    "path": "/dsharness-guide/cases/01-index/",
    "status": 301,
    "target": "/dsharness-guide/reference/",
    "activeWave": 1,
    "active": false,
    "noteZh": "案例采信规则并入速查导学页"
  },
  {
    "kind": "child",
    "key": "cases/02-arxiv",
    "path": "/dsharness-guide/cases/02-arxiv/",
    "status": 301,
    "target": "/dsharness-guide/develop/tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "前置条件为本地复跑通过才激活，否则改 410",
    "fallbackStatus": 410
  },
  {
    "kind": "child",
    "key": "cases/03-url-meta",
    "path": "/dsharness-guide/cases/03-url-meta/",
    "status": 301,
    "target": "/dsharness-guide/develop/tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "前置条件为本地复跑通过才激活，否则改 410",
    "fallbackStatus": 410
  },
  {
    "kind": "child",
    "key": "cases/04-audit",
    "path": "/dsharness-guide/cases/04-audit/",
    "status": 410,
    "target": null,
    "activeWave": 4,
    "active": false,
    "noteZh": "早期单次外部事件复述，退役为 410"
  },
  {
    "kind": "child",
    "key": "cases/05-creator",
    "path": "/dsharness-guide/cases/05-creator/",
    "status": 301,
    "target": "/dsharness-guide/use/modes-permissions/",
    "activeWave": 2,
    "active": false,
    "noteZh": "创造模式并入模式与权限页"
  },
  {
    "kind": "child",
    "key": "ecosystem/01-index",
    "path": "/dsharness-guide/ecosystem/01-index/",
    "status": 301,
    "target": "/dsharness-guide/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "并入插件导学 hub"
  },
  {
    "kind": "child",
    "key": "ecosystem/02-find",
    "path": "/dsharness-guide/ecosystem/02-find/",
    "status": 301,
    "target": "/dsharness-guide/plugins/find-and-verify/",
    "activeWave": 3,
    "active": false,
    "noteZh": "并入插件查找与核验页"
  },
  {
    "kind": "child",
    "key": "ecosystem/03-catalog",
    "path": "/dsharness-guide/ecosystem/03-catalog/",
    "status": 301,
    "target": "/dsharness-guide/plugins/index-source/",
    "activeWave": 1,
    "active": false,
    "noteZh": "修正索引数据并合并入索引源页"
  },
  {
    "kind": "child",
    "key": "ecosystem/04-publish",
    "path": "/dsharness-guide/ecosystem/04-publish/",
    "status": 301,
    "target": "/dsharness-guide/develop/publish/",
    "activeWave": 3,
    "active": false,
    "noteZh": "并入插件发布页"
  },
  {
    "kind": "child",
    "key": "ecosystem/05-health",
    "path": "/dsharness-guide/ecosystem/05-health/",
    "status": 301,
    "target": "/dsharness-guide/plugins/find-and-verify/",
    "activeWave": 3,
    "active": false,
    "noteZh": "并入插件查找与核验页"
  },
  {
    "kind": "child",
    "key": "resources/01-index",
    "path": "/dsharness-guide/resources/01-index/",
    "status": 301,
    "target": "/dsharness-guide/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "拆散并入插件导学 hub 与客户端核对表"
  },
  {
    "kind": "child",
    "key": "resources/02-learn",
    "path": "/dsharness-guide/resources/02-learn/",
    "status": 410,
    "target": null,
    "activeWave": 4,
    "active": false,
    "noteZh": "外部教程链接清单退役为 410"
  },
  {
    "kind": "child",
    "key": "resources/03-clients",
    "path": "/dsharness-guide/resources/03-clients/",
    "status": 301,
    "target": "/dsharness-guide/plugins/clients-and-tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "客户端信息核对表承接"
  },
  {
    "kind": "child",
    "key": "resources/04-plugins-core",
    "path": "/dsharness-guide/resources/04-plugins-core/",
    "status": 301,
    "target": "/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "跨栏目 301 到实时插件场景门户"
  },
  {
    "kind": "child",
    "key": "resources/05-plugins-ui",
    "path": "/dsharness-guide/resources/05-plugins-ui/",
    "status": 301,
    "target": "/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "跨栏目 301 到实时插件场景门户"
  },
  {
    "kind": "child",
    "key": "resources/06-integrations",
    "path": "/dsharness-guide/resources/06-integrations/",
    "status": 301,
    "target": "/dsharness-guide/plugins/clients-and-tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "集成方式并入周边工具核对表"
  },
  {
    "kind": "child",
    "key": "resources/07-devtools",
    "path": "/dsharness-guide/resources/07-devtools/",
    "status": 301,
    "target": "/dsharness-guide/plugins/clients-and-tools/",
    "activeWave": 3,
    "active": false,
    "noteZh": "开发工具并入周边工具核对表"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/impression/",
    "path": "/dsharness-guide/impression/",
    "status": 301,
    "target": "/dsharness-guide/reference/positioning/",
    "activeWave": 4,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/quickstart/",
    "path": "/dsharness-guide/quickstart/",
    "status": 301,
    "target": "/dsharness-guide/install/",
    "activeWave": 1,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/development/",
    "path": "/dsharness-guide/development/",
    "status": 301,
    "target": "/dsharness-guide/develop/",
    "activeWave": 3,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/glossary/",
    "path": "/dsharness-guide/glossary/",
    "status": 301,
    "target": "/dsharness-guide/reference/glossary/",
    "activeWave": 1,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/cases/",
    "path": "/dsharness-guide/cases/",
    "status": 301,
    "target": "/dsharness-guide/reference/",
    "activeWave": 1,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/ecosystem/",
    "path": "/dsharness-guide/ecosystem/",
    "status": 301,
    "target": "/dsharness-guide/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  },
  {
    "kind": "volume-root",
    "key": "/dsharness-guide/resources/",
    "path": "/dsharness-guide/resources/",
    "status": 301,
    "target": "/dsharness-guide/plugins/",
    "activeWave": 1,
    "active": false,
    "noteZh": "旧卷根原返回 302，切换后改为 301 直达目标"
  }
];

/** 旧卷根已全部下线，不再保留 200 过渡目录；/dsharness-guide/reference/ 现为新版速查 hub */
export const LEGACY_GUIDE_KEEP_200_ROOTS: string[] = [];

/** 旧站未推送：全部 301 撤销，旧地址全部 410 下线 */
export const LEGACY_GUIDE_OFFLINE = true;

/** 全部 63 个旧地址（56 旧子页 + 7 旧卷根）规范路径，用于 sitemap 与内链防御 */
export const LEGACY_GUIDE_ALL_PATHS: string[] = LEGACY_GUIDE_REDIRECTS.map((r) => r.path);

export const LEGACY_CROSS_ORIGIN_WHITELIST: string[] = ["/plugins/"];

function normalizeLegacyPath(pathname: string): string {
	let p = pathname;
	const qIdx = p.indexOf("?");
	if (qIdx !== -1) p = p.slice(0, qIdx);
	const hIdx = p.indexOf("#");
	if (hIdx !== -1) p = p.slice(0, hIdx);
	if (p.startsWith("/zh-CN/dsharness-guide")) p = p.slice(6);
	if (!p.endsWith("/")) p = p + "/";
	return p;
}

function appendUtmParams(originalPathname: string, target: string): string {
	const qIdx = originalPathname.indexOf("?");
	if (qIdx === -1) return target;
	const raw = originalPathname.slice(qIdx + 1).split("#")[0];
	const kept: string[] = [];
	for (const pair of raw.split("&")) {
		const key = pair.split("=")[0];
		try {
			if (key.startsWith("utm_") && decodeURIComponent(key).startsWith("utm_")) kept.push(pair);
		} catch {
			// 非法编码参数不透传
		}
	}
	return kept.length ? target + "?" + kept.join("&") : target;
}

/**
 * 统一旧指南解析入口：剥 /zh-CN 前缀后查表。
 * 默认模式（线上）：旧地址一律返回 410 Gone，不再产生任何 301；新 URL 返回 null。
 * options.all 仅供离线审计，返回历史映射（301 / 410）。
 */
export function resolveLegacyGuide(pathname: string, options: LegacyResolveOptions = {}): LegacyResolveResult | null {
	const normalized = normalizeLegacyPath(pathname);
	if (!normalized.startsWith("/dsharness-guide/")) return null;
	const rule = LEGACY_GUIDE_REDIRECTS.find((r) => r.path === normalized);
	if (!rule) return null;
	if (!options.all) {
		return LEGACY_GUIDE_OFFLINE ? { status: 410, location: null } : null;
	}
	if (rule.status === 410 || !rule.target) return { status: 410, location: null };
	return { status: 301, location: appendUtmParams(pathname, rule.target) };
}
