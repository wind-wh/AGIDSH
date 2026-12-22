/** 判断表四张：工作区 / 权限 / 运行模式 / 插件形态。依据官方快速入门与子系统参考整理，逐行标注可信度。 */
export type DecisionLevel = "official" | "tested" | "experience";

export interface DecisionRow {
	needZh: string;
	needEn: string;
	pickZh: string;
	pickEn: string;
	whyZh: string;
	whyEn: string;
	level: DecisionLevel;
}

export interface DecisionTable {
	key: string;
	no: string;
	titleZh: string;
	titleEn: string;
	answerZh: string;
	answerEn: string;
	leadZh: string;
	leadEn: string;
	rows: DecisionRow[];
	noteZh: string;
	noteEn: string;
	sourceZh: string;
	sourceEn: string;
}

export const DECISIONS_META = {
	version: "0.3.0-rc.3",
	verifiedAt: "2026-12-22",
	updatedAt: "2026-12-22",
	verifiedBy: "AGIDSH 编辑部",
	sourceZh: "官方快速入门 / 参考（rc.3 核对）",
	sourceEn: "Official quickstart / reference (rc.3 checked)",
	revisions: [
		{
			date: "2026-12-22",
			version: "v1.0",
			zh: "首发四张判断表：工作区 5 行 · 权限 6 行 · 运行模式 5 行 · 插件形态 6 行。",
			en: "First release: four decision tables — workspace 5 rows, permissions 6, run modes 5, plugin forms 6.",
		},
	],
};

export const DECISION_TABLES: DecisionTable[] = [
	{
		key: "workspace",
		no: "01",
		titleZh: "工作区怎么选",
		titleEn: "Which workspace?",
		answerZh: "一个项目一个目录，就在项目目录下启动",
		answerEn: "One project, one folder — start dsh inside it",
		leadZh: "工作区就是助手能读、能改的文件范围；不选它，输入框不会解锁。",
		leadEn: "A workspace is the file scope the assistant can read and change; without one the input box stays locked.",
		rows: [
			{
				needZh: "第一次打开 Web UI，输入框是灰的",
				needEn: "First time in the Web UI, the input box is greyed out",
				pickZh: "在「选择工作区」里把启动 `dsh` 时的目录加进来，然后选中它",
				pickEn: "Add the directory where you started `dsh` under Select workspace, then select it",
				whyZh: "输入框需要「模型 + 工作区」两样东西才解锁；这是正常现象，不是安装失败。",
				whyEn: "The box unlocks only after both a model and a workspace are set — this is normal, not a failed install.",
				level: "official",
			},
			{
				needZh: "想让助手整理某个项目",
				needEn: "You want the assistant to work on a project",
				pickZh: "先 `cd` 到那个项目目录再启动 `dsh`，然后在 UI 中选中它",
				pickEn: "`cd` into that project folder, start `dsh` there, then select it in the UI",
				whyZh: "`dsh` 进程把启动时所在目录当作默认文件系统位置；在哪个目录启动，就等于把哪个项目递到它面前。",
				whyEn: "The `dsh` process treats its launch directory as the default filesystem location.",
				level: "official",
			},
			{
				needZh: "同时在做好几个项目",
				needEn: "You juggle several projects",
				pickZh: "一个项目建一个工作区，用工作区选择器切换；每个会话绑定自己的工作区",
				pickEn: "Create one workspace per project, switch with the workspace picker; each session is bound to its own workspace",
				whyZh: "边界清楚，助手不会把 A 项目的改动写进 B 项目；导入对话/定时任务也能指定关联工作区。",
				whyEn: "Clean boundaries keep edits inside the right project; imported chats and scheduled tasks can also target a workspace.",
				level: "experience",
			},
			{
				needZh: "想让它写工作区之外的路径",
				needEn: "It needs to write outside the workspace",
				pickZh: "先别改工作区——这是权限问题，去看第 02 张表",
				pickEn: "Don't change the workspace — this is a permissions question, see table 02",
				whyZh: "默认 `workspace-write` 只允许写工作区根目录、额外授权目录和后端临时区域；把整块磁盘加成工作区不是正确解法。",
				whyEn: "The default `workspace-write` only permits the workspace root, explicitly allowed extra roots and temp areas; adding a whole disk is not the fix.",
				level: "official",
			},
			{
				needZh: "定时任务 / 自动化任务跑在哪个目录",
				needEn: "Which directory do scheduled tasks run in",
				pickZh: "创建任务时选「关联工作区」；没有 Workspace 时用宿主项目目录",
				pickEn: "Pick a related workspace when creating the task; without a workspace it uses the host project directory",
				whyZh: "自动化任务可关联任一已注册 Workspace；改了执行位置或工作区，后续运行会建各自的对话，preset 回到默认。",
				whyEn: "Scheduled tasks can target any registered workspace; changing the location or workspace makes later runs create their own conversations with the default preset.",
				level: "official",
			},
		],
		noteZh: "工作区选错时优先在 UI 里换一个正确的目录，不要直接把用户主目录或系统盘加进来。",
		noteEn: "If the workspace is wrong, switch to a proper directory in the UI — don't add your home folder or a system drive.",
		sourceZh: "官方快速入门 01（使用 Web UI）· 08（定时任务）",
		sourceEn: "Official quickstart 01 (Web UI) · 08 (scheduled tasks)",
	},
	{
		key: "permission",
		no: "02",
		titleZh: "权限怎么选",
		titleEn: "Which permission preset?",
		answerZh: "日常保持默认 `workspace-write`",
		answerEn: "Stay on the default `workspace-write`",
		leadZh: "权限由两个独立开关捆绑成预设：沙箱管文件写边界，审批管越界时问不问。默认表里只有 `workspace-write` 和 `danger-full-access`。",
		leadEn: "Permissions bundle two knobs into presets: the sandbox bounds file writes, approval decides whether to ask. The default table has only `workspace-write` and `danger-full-access`.",
		rows: [
			{
				needZh: "日常改代码、写文档（默认）",
				needEn: "Everyday coding and writing (default)",
				pickZh: "`workspace-write` 预设 = 沙箱 `workspace-write` + 审批 `ask`",
				pickEn: "`workspace-write` preset = sandbox `workspace-write` + approval `ask`",
				whyZh: "只允许写工作区与授权目录；越界或敏感操作会弹出询问，批准后才执行——大多数任务停在这里就够。",
				whyEn: "Writes stay inside the workspace and allowed roots; out-of-bounds steps prompt for approval — enough for most work.",
				level: "official",
			},
			{
				needZh: "明确要装工具、改系统目录，且能盯着每一步",
				needEn: "You must install tools or touch system paths and can watch every step",
				pickZh: "`danger-full-access` 预设 = 沙箱 `danger-full-access` + 审批 `never`",
				pickEn: "`danger-full-access` preset = sandbox `danger-full-access` + approval `never`",
				whyZh: "绕过文件隔离且不再弹窗；危险操作不会有人拦。只在受信任务里临时用，用完切回默认。",
				whyEn: "Bypasses file isolation and never prompts; nothing stops a risky step. Use temporarily for trusted tasks, then switch back.",
				level: "official",
			},
			{
				needZh: "启用了 Auto review，想让它自动审查越界操作",
				needEn: "Auto review is enabled and should vet out-of-bounds actions",
				pickZh: "`auto` 预设（仅集成启用时出现）= 沙箱 `danger-full-access` + 审批 `ask`",
				pickEn: "`auto` preset (only while the integration is live) = sandbox `danger-full-access` + approval `ask`",
				whyZh: "由 Auto review 集成接管放行判断；它不是长期默认，集成移除后选项也会消失。",
				whyEn: "The Auto review integration owns the admission decision; it is not a persistent default and disappears when the integration is gone.",
				level: "official",
			},
			{
				needZh: "只想让它只读查看，绝对不改文件",
				needEn: "Read-only review — never touch files",
				pickZh: "沙箱模式 `read-only`（默认预设表里没有，需要在预设表自行配置）",
				pickEn: "Sandbox mode `read-only` (not in the default preset table; configure a preset to expose it)",
				whyZh: "官方默认只预置 `workspace-write` 与 `danger-full-access` 两档；`read-only` 是合法沙箱模式，但不在默认预设里。",
				whyEn: "The shipped table ships only `workspace-write` and `danger-full-access`; `read-only` is a valid sandbox mode but not a default preset.",
				level: "official",
			},
			{
				needZh: "界面上显示 `custom`",
				needEn: "The UI shows `custom`",
				pickZh: "选回 `workspace-write` 或 `danger-full-access` 任意一个预设即可",
				pickEn: "Pick either `workspace-write` or `danger-full-access` again",
				whyZh: "`custom` 是沙箱/审批被单独改成了不匹配任何预设组合后的派生状态，不能作为切换目标。",
				whyEn: "`custom` is a derived state when the two knobs match no preset; it cannot be selected as a target.",
				level: "official",
			},
			{
				needZh: "无人值守 / CI，不想弹窗",
				needEn: "Unattended runs / CI — no prompts",
				pickZh: "审批策略 `never`：需要审批的操作会被直接拒绝",
				pickEn: "Approval policy `never`: every step needing approval is rejected outright",
				whyZh: "`never` 不是「自动批准」，而是不问直接拒绝；无人值守前先确认任务不需要越界或提权。",
				whyEn: "`never` is not auto-approve — it rejects every ask without prompting; make sure the task needs no escalation.",
				level: "official",
			},
		],
		noteZh: "拿不准就用默认 `workspace-write`；确实要全放行，也只在受信任务中临时切到 `danger-full-access` 并盯着。",
		noteEn: "When unsure, keep `workspace-write`; only switch to `danger-full-access` temporarily for trusted tasks and keep an eye on it.",
		sourceZh: "参考 subsystems/permission-presets · approval · sandbox；快速入门 01",
		sourceEn: "Reference: subsystems/permission-presets · approval · sandbox; quickstart 01",
	},
	{
		key: "mode",
		no: "03",
		titleZh: "运行模式怎么选",
		titleEn: "Which run mode?",
		answerZh: "默认「标准模式」，批量任务再考虑 PTC",
		answerEn: "Default to Standard; consider PTC for batch work",
		leadZh: "输入框上方可以切换运行模式。四种模式的差别不只是工具多少，而是 Agent 的工作方式变了。",
		leadEn: "Switch run modes above the input box. They differ not just in tool count but in how the agent works.",
		rows: [
			{
				needZh: "绝大多数任务（默认）",
				needEn: "Most tasks (default)",
				pickZh: "标准模式（standard）",
				pickEn: "Standard mode",
				whyZh: "功能最完整：文件编辑、Shell、文件与网页检索、Skills、计划、目标、子代理和工作流。",
				whyEn: "Full feature set: file editing, shell, file/web search, skills, plans, goals, subagents and workflows.",
				level: "official",
			},
			{
				needZh: "批量、重复、多步工具调用，还要筛选汇总",
				needEn: "Batch, repetitive, multi-step tool calls with filtering and summaries",
				pickZh: "PTC 模式",
				pickEn: "PTC mode",
				whyZh: "标准模式全部能力 + 让模型写一段 TypeScript 程序，把多步工具调用打包成一次执行；轨迹里会出现 `run_code`。",
				whyEn: "All of Standard plus a model-written TypeScript program that batches multiple tool calls into one run; traces show `run_code`.",
				level: "official",
			},
			{
				needZh: "测模型本身 / 最小环境",
				needEn: "Benchmarking the model itself / minimal environment",
				pickZh: "极简模式（minimal）",
				pickEn: "Minimal mode",
				whyZh: "只保留终端与文件编辑两个工具，支持上下文压缩；官方示例同一简单任务约 1.7K token，标准模式约 30K。",
				whyEn: "Only terminal and file editing, with context compression; the official sample used ~1.7K tokens vs ~30K in Standard.",
				level: "official",
			},
			{
				needZh: "写插件、改界面、造自己的模式",
				needEn: "Writing plugins, changing UI, authoring your own mode",
				pickZh: "创造模式（creator）",
				pickEn: "Creator mode",
				whyZh: "标准模式全部能力 + 运行时检查、插件实验与 preset 创作指导——用来「改 DSH 本身」。",
				whyEn: "All of Standard plus runtime inspection, plugin experiments and preset authoring guidance — for customizing DSH itself.",
				level: "official",
			},
			{
				needZh: "接着聊从 chat.deepseek.com 导入的对话",
				needEn: "Continuing an imported chat.deepseek.com conversation",
				pickZh: "导入时可选聊天模式（chat）：只对话不碰文件；要改文件就选标准模式",
				pickEn: "On import you may pick Chat mode (talk only, no files); choose Standard to edit files",
				whyZh: "新消息发出后，该会话的模式不能再改——导入时就要选好。",
				whyEn: "Once a new message is sent, the session's mode can no longer change — choose at import time.",
				level: "official",
			},
		],
		noteZh: "切到 PTC 后轨迹视图里能看到模型写的程序；日常任务不需要为了「更强」乱切，标准模式就是默认答案。",
		noteEn: "In PTC the trace view shows the model's program; don't switch modes just for 'more power' — Standard is the default answer.",
		sourceZh: "官方快速入门 01（使用 Web UI）· 05（导入 DeepSeek 对话）",
		sourceEn: "Official quickstart 01 (Web UI) · 05 (import DeepSeek chats)",
	},
	{
		key: "plugin",
		no: "04",
		titleZh: "插件形态怎么选",
		titleEn: "Plugin, Skill or MCP?",
		answerZh: "加能力装插件，加方法用 Skill，接外部服务用 MCP",
		answerEn: "Plugin adds capability; Skill adds method; MCP connects external services",
		leadZh: "同样是「装个东西」，三种形态的安装方式、入口和排错路径完全不同，先认清形态再动手。",
		leadEn: "All three look like 'installing something', but their install paths, entry points and troubleshooting differ — identify the form first.",
		rows: [
			{
				needZh: "要加新工具、界面面板、模型 provider 或整套工作流",
				needEn: "A new tool, UI panel, model provider or full workflow",
				pickZh: "DSH 插件（npm 包 / 组合包）",
				pickEn: "DSH plugin (npm package / bundle)",
				whyZh: "在插件页或索引源里安装，激活后进入 profile 的 bundles 与工具表；可带 UI，也可能只是后台服务。",
				whyEn: "Install from the Plugins page or an index source; once active it enters the profile bundles and tool table — with UI or as a background service.",
				level: "official",
			},
			{
				needZh: "只是「一段做事的方法」：写作套路、审稿流程、领域经验",
				needEn: "Just a method: writing playbooks, review steps, domain know-how",
				pickZh: "Skill（技能）：目录或单文件 `SKILL.md`",
				pickEn: "Skill: a `SKILL.md` bundle or flat file",
				whyZh: "放在本地技能目录，由模型通过面向模型的 `skill` 工具按需加载；名称 kebab-case，无需构建安装。",
				whyEn: "Lives in local skill roots and is loaded on demand through the model-facing `skill` tool; kebab-case names, no build step.",
				level: "official",
			},
			{
				needZh: "已有外部工具/服务（数据库、记忆系统等），想接进同一张工具表",
				needEn: "An external tool/service (database, memory system) to expose in the same tool table",
				pickZh: "MCP 服务：用 cordis patch 配 stdio 或 HTTP",
				pickEn: "MCP server: configure stdio or HTTP via a cordis patch",
				whyZh: "工具会以 `mcp__<server>__<tool>` 出现；DSH 只负责启动 stdio 子进程或连接 HTTP，不负责下载/初始化上游服务。",
				whyEn: "Tools appear as `mcp__<server>__<tool>`; DSH starts stdio children or connects to HTTP but does not download or initialize the upstream service.",
				level: "official",
			},
			{
				needZh: "Skill 放项目里还是全局？",
				needEn: "Should a Skill live in the project or globally?",
				pickZh: "项目级：`.dsh/skills`、`.agents/skills`；全局：`$DSH_HOME/skills`、`~/.agents/skills`",
				pickEn: "Project: `.dsh/skills`, `.agents/skills`; global: `$DSH_HOME/skills`, `~/.agents/skills`",
				whyZh: "发现优先级：project-dsh(100) → project-agents(200) → custom(300) → user-dsh(400) → user-agents(500) → bundled(600)。",
				whyEn: "Discovery rank: project-dsh(100) → project-agents(200) → custom(300) → user-dsh(400) → user-agents(500) → bundled(600).",
				level: "official",
			},
			{
				needZh: "装好了却找不到入口",
				needEn: "Installed, but there is no visible entry",
				pickZh: "先判断形态：Skill 开新会话问「有哪些技能」；插件看 active/bundle；MCP 看 `mcp__…` 工具",
				pickEn: "Identify the form: new session for Skill; check active/bundle for plugins; look for `mcp__…` tools for MCP",
				whyZh: "很多「插件」其实没有 UI，入口在会话工具、斜杠命令或独立端口；对应排错手册 T15 / T12。",
				whyEn: "Many 'plugins' have no UI; their entry is a session tool, slash command or local port — see troubleshooting T15 / T12.",
				level: "experience",
			},
			{
				needZh: "不确定该装哪一种",
				needEn: "Not sure which one you need",
				pickZh: "看 README / 详情页：有 npm 包与 profile 依赖通常是插件；只有 `SKILL.md` 是 Skill；要求启动命令或 URL 的是 MCP",
				pickEn: "Read the README: npm package + profile deps usually means plugin; only `SKILL.md` means Skill; a command or URL to launch means MCP",
				whyZh: "拿不准就先选轻的：Skill → 插件 → MCP，能少一层运行时是一层。",
				whyEn: "When unsure, start light: Skill → plugin → MCP — one less runtime is one less thing to break.",
				level: "experience",
			},
		],
		noteZh: "Skill 不支持嵌套递归发现（`**/SKILL.md`）；目录包用 `<name>/SKILL.md`，也接受平铺的 `<name>.md`。",
		noteEn: "Skills do not support nested recursive discovery (`**/SKILL.md`); use `<name>/SKILL.md` bundles or flat `<name>.md` files.",
		sourceZh: "官方快速入门 09（记忆 MCP）· 10（插件索引）；参考 subsystems/skills",
		sourceEn: "Official quickstart 09 (MCP) · 10 (plugin index); reference: subsystems/skills",
	},
];
