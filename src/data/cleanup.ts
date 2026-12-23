/**
 * R-03 插件清理卡：5 张（4 张实证 + 1 张通用缓存卡）。
 * 数据全部取自 seed/eval/AGIDSH-E-2026-0004 / 0007 / 0009 / 0010 的实跑记录（summary + traceRef）。
 * 原则：只做「实测到这一步为止干净」的实证陈述，不自称保证清干净，不做概率推断。
 */
export interface CleanupStep {
	zh: string;
	en: string;
	cmd?: string;
}

export interface CleanupCard {
	id: string;
	/** 实证来源评测编号；通用卡为空 */
	evalCode?: string;
	pluginName: string;
	versionEvaluated?: string;
	/** 该卡实证时的 DSH 版本（短） */
	dshVersion?: string;
	platform?: string;
	titleZh: string;
	titleEn: string;
	residueZh: string;
	residueEn: string;
	steps: CleanupStep[];
	verifyZh: string;
	verifyEn: string;
	caveatZh: string;
	caveatEn: string;
	traceRef?: string;
	itWorksNoteZh?: string;
	itWorksNoteEn?: string;
	generic?: boolean;
}

export const CLEANUP_CARDS: CleanupCard[] = [
	{
		id: "CL-01",
		evalCode: "AGIDSH-E-2026-0004",
		pluginName: "dsh-our-free-model",
		versionEvaluated: "3.1.0",
		dshVersion: "0.3.0-rc.2",
		platform: "Windows 11 · DSH headless profile",
		titleZh: "dsh-our-free-model：卸载后 ~/.dsh/our-free-model 残留 947 个文件 / 14.6MB",
		titleEn: "dsh-our-free-model: 947 files / 14.6MB left in ~/.dsh/our-free-model after uninstall",
		residueZh:
			"卸载后 package.json 与 node_modules 已恢复（16.29MB → 6.67MB），但数据目录 ~/.dsh/our-free-model 残留 947 个文件、14.6MB；另外曾把 profile 的默认模型指向 this provider，需要改回。",
		residueEn:
			"After uninstalling, package.json and node_modules were restored (16.29MB → 6.67MB), but ~/.dsh/our-free-model still held 947 files (14.6MB); the profile default-model override also had to be reverted.",
		steps: [
			{ zh: "在 profile 里移除插件，确认 package.json / node_modules 回到安装前体积。", en: "Remove the plugin from the profile; confirm package.json / node_modules shrink back." },
			{
				zh: "删除残留数据目录（先看一眼体积再删）。",
				en: "Delete the leftover data directory (check its size first).",
				cmd: "du -sh ~/.dsh/our-free-model && rm -rf ~/.dsh/our-free-model",
			},
			{
				zh: "还原 profile 配置里指向 our-free-model 的默认模型设置（Windows 客户端可回到设置页重选），重启 DSH。",
				en: "Revert the profile config that pointed the default model at our-free-model (or reselect it in settings on Windows), then restart DSH.",
			},
		],
		verifyZh: "评测记录：恢复配置后默认模型 3.3s 正常回复。跑一句普通对话确认默认模型已回。",
		verifyEn: "Eval log: after restoring the config the default model answered in 3.3s. Run one normal prompt to confirm.",
		caveatZh: "实证仅覆盖 3.1.0 / DSH 0.3.0-rc.2（Windows 11）。其他版本的数据目录路径与文件名可能变化，删之前先确认路径存在。",
		caveatEn: "Evidence covers 3.1.0 / DSH 0.3.0-rc.2 on Windows 11 only. Paths may differ on other versions; confirm before deleting.",
		traceRef: "trace://AGIDSH-E-2026-0004/T-05",
	},
	{
		id: "CL-02",
		evalCode: "AGIDSH-E-2026-0007",
		pluginName: "agentmemory",
		versionEvaluated: "0.9.36",
		dshVersion: "0.3.0-rc.2",
		platform: "Ubuntu (WSL2) · DSH headless profile",
		titleZh: "agentmemory：卸载后数据目录 28MB + 两处 DSH 配置残留；npx 缓存约 703MB",
		titleEn: "agentmemory: 28MB data dir + two DSH config files left; ~703MB npx cache",
		residueZh:
			"agentmemory stop --force 与 remove --force 能删偏好与二进制，但数据目录（28MB）以及 ~/.dsh/cordis.patch.yml、~/.dsh/AGENTS.md 两处由 connect 写入的配置会残留；另外 npx 拉起的 MCP 在 ~/.npm/_npx 留下约 703MB 缓存。",
		residueEn:
			"agentmemory stop --force and remove --force removed prefs and binaries, but the data directory (28MB) and two DSH config files written by connect (~/.dsh/cordis.patch.yml, ~/.dsh/AGENTS.md) stayed; the npx-launched MCP also left ~703MB under ~/.npm/_npx.",
		steps: [
			{
				zh: "先停守护进程，再卸插件。",
				en: "Stop the daemon first, then remove the plugin.",
				cmd: "agentmemory stop --force && agentmemory remove --force",
			},
			{
				zh: "清理数据目录（28MB，路径以 agentmemory 自身输出为准），并删掉 / 还原 connect 写入的两处配置（只删本插件写入的段，别把原有内容整文件删了）。",
				en: "Remove the data dir (28MB; check the tool's own output for its path) and clean or restore the two config files written by connect (remove only this plugin's block).",
			},
			{
				zh: "查看并按需清理 npx 缓存（下次会自动重下；不影响其他 npx 之外的东西）。",
				en: "Inspect and optionally clear the npx cache (it re-downloads next time).",
				cmd: "du -sh ~/.npm/_npx",
			},
		],
		verifyZh: "评测记录：手动清理后普通 headless 任务 6s 恢复正常。",
		verifyEn: "Eval log: after manual cleanup a normal headless task recovered in 6s.",
		caveatZh:
			"评测环境是新建 profile；若你原本就有 ~/.dsh/AGENTS.md，请只删 agentmemory 自动追加的内容。缓存 703MB 未全部删除复测，只记录了体积。",
		caveatEn:
			"The eval used a fresh profile; if you already had ~/.dsh/AGENTS.md, remove only what agentmemory appended. The 703MB cache was measured, not fully re-tested after deletion.",
		traceRef: "trace://AGIDSH-E-2026-0007/T-05",
	},
	{
		id: "CL-03",
		evalCode: "AGIDSH-E-2026-0009",
		pluginName: "dsh-web-all (@linxin666/dsh-web-all)",
		versionEvaluated: "0.4.28",
		dshVersion: "0.3.0-rc.3",
		platform: "Ubuntu (WSL2) · web + headless profile",
		titleZh: "dsh-web-all：卸载后 6 处 ~/.dsh 状态文件 + pnpm store 118MB 残留",
		titleEn: "dsh-web-all: 6 state files under ~/.dsh + 118MB pnpm store left behind",
		residueZh:
			"remove 0s、package.json / dump-config 已还原，但残留 6 处 ~/.dsh 状态文件（约 44KB）+ pnpm store 118MB，profile yaml 里为它写的 allowBuilds / minimumReleaseAgeExclude 也要手工还原。另：默认开启匿名安装遥测与手机远程入口（设置里可关）。",
		residueEn:
			"remove took 0s and package.json / dump-config were restored, but 6 state files under ~/.dsh (~44KB) and 118MB of pnpm store stayed, and the allowBuilds / minimumReleaseAgeExclude lines in profile yaml need manual cleanup. Note: anonymous install telemetry and the phone remote entry are on by default (can be turned off in settings).",
		steps: [
			{ zh: "在 web 与 headless 两个 profile 都卸载 @linxin666/dsh-web-all。", en: "Remove @linxin666/dsh-web-all from both the web and headless profiles." },
			{
				zh: "对照 T-07 记录，清理 ~/.dsh 下 6 处状态文件（约 44KB；先列目录确认文件名再删）。",
				en: "Clean the 6 state files under ~/.dsh (~44KB; list them first, then delete).",
				cmd: "ls -la ~/.dsh",
			},
			{
				zh: "回收没有被引用的 pnpm 包（本例约 118MB），并还原 profile yaml 的两处改动。",
				en: "Reclaim unreferenced pnpm packages (~118MB here) and revert the two profile yaml edits.",
				cmd: "pnpm store prune",
			},
		],
		verifyZh: "评测记录：手工清理 6 处残留后，普通 headless 任务 5s 正常。",
		verifyEn: "Eval log: after clearing the 6 leftovers a normal headless task ran in 5s.",
		caveatZh: "实证仅覆盖 0.4.28 / DSH 0.3.0-rc.3；pnpm store prune 是全局回收未引用包，可能影响其他用 pnpm 的项目（只会让它们下次重装）。",
		caveatEn: "Evidence covers 0.4.28 / DSH 0.3.0-rc.3 only; pnpm store prune is global and may affect other pnpm projects (they just reinstall next time).",
		traceRef: "trace://AGIDSH-E-2026-0009/T-07",
	},
	{
		id: "CL-04",
		evalCode: "AGIDSH-E-2026-0010",
		pluginName: "dsh-desktop",
		versionEvaluated: "2.0.29-next",
		dshVersion: "0.3.0-rc.3",
		platform: "Ubuntu (WSL2) + WSLg · Electron 桌面包",
		titleZh: "dsh-desktop：往真实主目录写 ~/.agents-anywhere（52KB）；Quit 后 6 个进程残留",
		titleEn: "dsh-desktop: writes ~/.agents-anywhere (52KB) into your real HOME; 6 processes survive Quit",
		residueZh:
			"恢复模式里点 Quit 后仍有 6 个进程残留；隔离 HOME 测试时发现它照样往真实 HOME 写 ~/.agents-anywhere/dsh-agent-bridge（52KB）；UI 卸载插件后会留空 node_modules 目录与 .plugin-manager/logs（约 90KB）。另：匿名体验计划（UEIP）、Agent Bridge / Tokens Anywhere 默认 ON。",
		residueEn:
			"After Quit in recovery mode, 6 processes were still alive; even with an isolated HOME it wrote ~/.agents-anywhere/dsh-agent-bridge (52KB) into the real HOME; UI plugin uninstall leaves an empty node_modules dir and .plugin-manager/logs (~90KB). UEIP, Agent Bridge and Tokens Anywhere are ON by default.",
		steps: [
			{
				zh: "先列出并结束残留进程（评测里 Quit 后仍有 6 个），再关掉窗口。",
				en: "List and stop the leftover processes (6 survived Quit in the eval) before closing.",
				cmd: "ps -ef | grep -iE 'dsh-desktop|deepseek-harness' | grep -v grep",
			},
			{
				zh: "删除它写进真实主目录的桥接目录（确认里面只有 dsh-agent-bridge）。",
				en: "Remove the bridge directory written into your real HOME (confirm it only contains dsh-agent-bridge).",
				cmd: "ls -la ~/.agents-anywhere && rm -rf ~/.agents-anywhere",
			},
			{
				zh: "删应用目录与空 node_modules、.plugin-manager/logs；下次启动前先在设置里关掉匿名指标与 Agent Bridge。",
				en: "Delete the app dir, the empty node_modules and .plugin-manager/logs; turn off anonymous metrics and Agent Bridge in settings before next launch.",
			},
		],
		verifyZh: "评测记录：T-09 收尾后确认无残留进程、无残留端口。",
		verifyEn: "Eval log: T-09 confirmed no leftover processes or ports after cleanup.",
		caveatZh: "实证仅针对 Linux x64 2.0.29-next（next 通道）。桌面端卸载不保证清真实 HOME，跨平台路径可能不同。",
		caveatEn: "Evidence covers Linux x64 2.0.29-next (next channel) only. Desktop uninstall does not clean the real HOME; paths may differ per OS.",
		traceRef: "trace://AGIDSH-E-2026-0010/T-09",
	},
	{
		id: "CL-05",
		pluginName: "通用：pnpm store / npx 缓存",
		generic: true,
		titleZh: "通用：装得越多缓存越肥——实测 ~/.npm/_npx 约 703MB、单个插件可留 118MB pnpm store",
		titleEn: "Generic: caches grow with every plugin — ~703MB in ~/.npm/_npx and 118MB pnpm store seen in evals",
		residueZh:
			"插件即使卸载了，pnpm store 与 npx 缓存也不会自动回收。本站评测里：agentmemory 留下约 703MB 的 ~/.npm/_npx 缓存，dsh-web-all 留下 118MB pnpm store。",
		residueEn:
			"Even after uninstalling, pnpm store and npx caches are not reclaimed automatically. In our evals: agentmemory left ~703MB under ~/.npm/_npx; dsh-web-all left 118MB of pnpm store.",
		steps: [
			{
				zh: "先看占了多少。",
				en: "Check how much they take.",
				cmd: "du -sh ~/.npm/_npx 2>/dev/null; pnpm store path",
			},
			{
				zh: "回收未被引用的 pnpm 包。",
				en: "Reclaim unreferenced pnpm packages.",
				cmd: "pnpm store prune",
			},
			{
				zh: "需要时清掉 npx 缓存（下次会重下）。",
				en: "When needed, clear the npx cache (it re-downloads later).",
				cmd: "rm -rf ~/.npm/_npx",
			},
		],
		verifyZh: "清理后回到 DSH 跑一句普通对话，确认正在用的插件仍正常。",
		verifyEn: "Run one normal prompt after cleaning to confirm active plugins still work.",
		caveatZh: "只清理缓存层，不会卸载插件；pnpm store prune 是全局的，其他项目下次会重装依赖。体积是单次实测，不代表普遍值。",
		caveatEn: "This only clears caches, not plugins; pnpm store prune is global. Sizes are single-observation numbers, not an average.",
	},
];

export function cleanupCardsForEval(evalCode: string): CleanupCard[] {
	return CLEANUP_CARDS.filter((c) => c.evalCode === evalCode);
}

export function allCleanupCards(): CleanupCard[] {
	return CLEANUP_CARDS;
}
