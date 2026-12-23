/**
 * DSH 动态（Release Radar）编辑部内容层：
 *   官方 GitHub Releases 原文由 scripts/fetch-releases.mjs 自动同步；
 *   这里只保留版本标题与事实要点（headline + facts，取自官方条目归纳），
 *   硬规定 12：不写编辑部结论、不给「建议升级 / 谨慎 / 按需」等选型判断，未覆盖的版本走默认兜底，不编造。
 */
export interface ReleaseNote {
	headlineZh: string;
	headlineEn: string;
	factsZh: string[];
	factsEn: string[];
}

export interface ReleaseRec {
	tag: string;
	version: string;
	name: string;
	htmlUrl: string;
	publishedAt: string;
	prerelease: boolean;
	introZh: string;
	introEn: string;
	sectionsZh: { key: string; title: string; items: { text: string; credits: string[] }[] }[];
	sectionsEn: { key: string; title: string; items: { text: string; credits: string[] }[] }[];
	compareUrl: string;
	fetchedAt: string;
}

export const RELEASE_CATS: Record<string, { zh: string; en: string }> = {
	"features": {
		"zh": "新增功能",
		"en": "New features"
	},
	"improvements": {
		"zh": "体验优化",
		"en": "Improvements"
	},
	"fixes": {
		"zh": "问题修复",
		"en": "Bug fixes"
	},
	"chores": {
		"zh": "其他变更",
		"en": "Chores"
	},
	"breaking": {
		"zh": "破坏性变更",
		"en": "Breaking changes"
	},
	"other": {
		"zh": "其他",
		"en": "Other"
	}
};

export const RELEASE_NOTES: Record<string, ReleaseNote> = {
	"0.3.0-rc.4": {
		"headlineZh": "Bash 工具可以省略 description，命令照样直接跑",
		"headlineEn": "Bash tool runs even when description is omitted",
		"factsZh": [
			"官方放宽 Bash 工具参数兼容性：执行时省略 `description` 参数也能直接运行命令。",
			"少传一个字段，脚本调用 Bash 时更不容易卡在参数校验。"
		],
		"factsEn": [
			"Bash tool parameter compatibility is relaxed: commands run directly when `description` is omitted at execution time.",
			"One less field to pass, so scripted Bash calls are less likely to fail parameter validation."
		]
	},
	"0.3.0-rc.3": {
		"headlineZh": "自动电脑操作（CUA）默认启用，Windows / macOS 多修了一轮",
		"headlineEn": "Computer Use (CUA) is enabled by default, with Windows/macOS fixes",
		"factsZh": [
			"CUA 插件默认启用，并改进了智能体与用户引导；投屏预览会显示虚拟指针，能看到移动轨迹和点击位置。",
			"修复 Windows CUA 失败/取消时按键和鼠标未释放、误把 UWP 临时窗口当操作窗口、截图缩放误报；修复 macOS 截图选中虚拟指针或提示面板。",
			"修复聊天模式启用插件时额外带入非预期工具的问题。"
		],
		"factsEn": [
			"CUA is enabled by default with better agent/user guidance; the screen-cast preview shows a virtual pointer with movement and click positions.",
			"Fixes Windows CUA stuck keys/buttons after fail or cancel, UWP transient windows and scaled-capture false errors; fixes macOS captures picking the virtual pointer or hint panel.",
			"Fixes Chat mode bringing unexpected extra tools when plugins are enabled."
		]
	},
	"0.3.0-rc.2": {
		"headlineZh": "Computer Use 上架插件页，官方给了 cua-mcp 起步模板",
		"headlineEn": "Computer Use moves into the plugins page, plus an official `cua-mcp` profile",
		"factsZh": [
			"Computer Use 可在插件页「内置插件配置」开启；npm 分发的辅助程序已签名。",
			"兼容旧版 profile 中弃用的 `agents` 配置导致的启动失败；修复会话面板展开异常。",
			"官方提供 `cua-mcp` 模板，可通过 `dsh --profile cua-mcp` 直接启动。"
		],
		"factsEn": [
			"Computer Use can be enabled from Built-in plugin configuration on the plugins page; the npm-distributed helper is signed.",
			"Fixes startup failures from deprecated `agents` config in legacy profiles and unexpected session panel expansion.",
			"An official `cua-mcp` profile template launches directly with `dsh --profile cua-mcp`."
		]
	},
	"0.3.0-rc.1": {
		"headlineZh": "0.3.0 大版本：代码审阅、官方连接器、Web 远程与聊天模式",
		"headlineEn": "The 0.3.0 jump: code review, official connectors, web remote and chat mode",
		"factsZh": [
			"新增代码审阅页面，集中处理本人相关 PR，可在会话里与智能体协作审阅；新增会话状态面板与已读/未读。",
			"新增 MCP / CLI 连接器管理，官方连接器覆盖 Linear、Notion、腾讯文档、飞书、企业微信、腾讯会议、钉钉；支持从 Codex / Claude Code 导入 MCP。",
			"新增 Web 远程连接（二维码、登录链接、设备配对）、语音输入云端识别与实验性语音朗读；插件市场支持 Git 仓库来源（含私有仓库）。",
			"新增实验性 IM 插件（QQ、Telegram、飞书、Lark）、侧栏对话 `/side`、会话续跑与时间线插件。"
		],
		"factsEn": [
			"New code review page for your PRs with in-session agent review, plus a session status panel and read/unread states.",
			"New MCP/CLI connector management with official connectors for Linear, Notion, Tencent Docs, Feishu, WeCom, Tencent Meeting and DingTalk; import MCP from Codex/Claude Code.",
			"Web remote connections (QR, login link, device pairing), voice input, experimental speech playback, and Git-repo plugin sources including private repos.",
			"Experimental IM plugin (QQ, Telegram, Feishu, Lark), sidebar chat `/side`, session resume and timeline plugins."
		]
	},
	"0.3.0-alpha.1": {
		"headlineZh": "0.3.0 首个 alpha：聊天模式预览与远程设备管理",
		"headlineEn": "First 0.3.0 alpha: chat-mode preview and remote device management",
		"factsZh": [
			"这是 0.3.0 系列的第一版预览，后续 rc.1 已汇总更大范围的改动。"
		],
		"factsEn": [
			"This is the first preview of 0.3.0; rc.1 already rolls up a much wider set of changes."
		]
	}
};

export function noteFor(version: string): ReleaseNote {
	const hit = RELEASE_NOTES[version];
	if (hit) return hit;
	return {
		headlineZh: `DSH ${version} 更新`,
		headlineEn: `DSH ${version} release`,
		factsZh: [],
		factsEn: [],
	};
}

export function sectionsOf(rel: ReleaseRec, zh: boolean) {
	const first = zh ? rel.sectionsZh : rel.sectionsEn;
	const second = zh ? rel.sectionsEn : rel.sectionsZh;
	return (first && first.length ? first : second || []).filter((s) => s.items && s.items.length);
}

export function countsOf(rel: ReleaseRec, zh = true) {
	const out = { features: 0, improvements: 0, fixes: 0, chores: 0, breaking: 0, other: 0, total: 0 };
	for (const sec of sectionsOf(rel, zh)) {
		const n = sec.items.length;
		out.total += n;
		if (sec.key in out) out[sec.key] += n;
		else out.other += n;
	}
	return out;
}

export function dateInShanghai(iso: string) {
	try {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: "Asia/Shanghai",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
		}).format(new Date(iso));
	} catch {
		return String(iso || "").slice(0, 10);
	}
}

/** 首页「本周更新」条目：最新 Release 自动置顶，编辑部旧条目顺延。 */
export function releaseToWeekly(rel: ReleaseRec) {
	const c = countsOf(rel, true);
	const note = noteFor(rel.version);
	const bitsZh = [
		c.features ? `新增 ${c.features}` : "",
		c.improvements ? `体验优化 ${c.improvements}` : "",
		c.fixes ? `问题修复 ${c.fixes}` : "",
		c.chores ? `其他 ${c.chores}` : "",
	].filter(Boolean);
	const bitsEn = [
		c.features ? `${c.features} new` : "",
		c.improvements ? `${c.improvements} improvements` : "",
		c.fixes ? `${c.fixes} fixes` : "",
		c.chores ? `${c.chores} chores` : "",
	].filter(Boolean);
	const date = dateInShanghai(rel.publishedAt);
	return {
		date,
		titleZh: `DSH ${rel.version}：${note.headlineZh}`,
		titleEn: `DSH ${rel.version}: ${note.headlineEn}`,
		summaryZh: `官方更新共 ${c.total} 条${bitsZh.length ? `（${bitsZh.join(" / ")}）` : ""}。`,
		summaryEn: `Official release: ${c.total} items${bitsEn.length ? ` (${bitsEn.join(" / ")})` : ""}.`,
		impactZh: (note.factsZh || []).join("；"),
		impactEn: (note.factsEn || []).join("; "),
		source: "GitHub Releases · 官方原文",
		verifiedAt: date,
		verifiedBy: "AGIDSH 编辑部 解读",
		link: `releases/#v${rel.version}`,
	};
}
