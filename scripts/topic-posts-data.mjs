/**
 * 首批 4 篇专题深读 + 语录字段回填数据（导入器唯一数据源）。
 * 正文存于 ./topic-posts-md/*.md，写作遵循硬规定 12 §5 方法论（开篇直给结论句本身，不贴元标签）。
 */
import fs from "node:fs";

const readMd = (file) => fs.readFileSync(new URL(`./topic-posts-md/${file}`, import.meta.url), "utf8");

const AUTHOR = "AGIDSH Editorial (AGIDSH 编辑部)";
const dateIso = (day, hour = "06") => `${day}T${hour}:00:00.000Z`;

export const QUOTE_BACKFILL = {
	slug: "liang-wenfeng-quotes",
	collection: "blog_posts",
	fields: {
		column: "archive",
		topic_slugs: JSON.stringify([]),
		evidence_level: "compiled",
		tested_version: "",
		verified_at: "2026-12-28T00:00:00.000Z",
		key_facts: [
			"A 级引语出自 36氪「暗涌Waves」2023-05 与 2024-07 两次公开专访，可逐字对照原文。",
			"B 级引语来自 2026 年 5 月投资人闭门会录音转写的媒体转述，未经 DeepSeek 或本人逐字确认。",
			"正文单独列出 3 句未见原始出处的常见误传说法，与有出处的直接引语分开摆放。",
		].join("\n"),
		related_plugins: JSON.stringify([]),
		source_items: JSON.stringify([
			{ label: "36氪·暗涌Waves：《疯狂的幻方：一家隐形AI巨头的大模型之路》", url: "https://36kr.com/p/2272896094586500", level: "A 级专访" },
			{ label: "36氪·暗涌Waves：《揭秘DeepSeek：一个更极致的中国技术理想主义故事》", url: "https://36kr.com/p/2872793466982535", date: "2024-07-22", level: "A 级专访" },
			{ label: "21世纪经济报道：《梁文锋的闭门会：不想做下一个字节、腾讯，“前面的都是芝麻”》", url: "https://www.21jingji.com/article/20260723/herald/1349e1f699e387370cf7a2102bce2f31.html", date: "2026-07-23", level: "B 级媒体转述" },
			{ label: "21世纪经济报道：《梁文锋会议纪要更新》摘录报道", url: "https://www.21jingji.com/article/20260723/herald/a6255627c8678b499714595018a9ee5e.html", date: "2026-07-23", level: "B 级媒体转述" },
		]),
	},
};

export const TOPIC_POSTS = [
	{
		collection: "blog_posts",
		slug: "dsh-0-4-rc1-desktop-upgrade-notes",
		title: "DSH 0.4.0-rc.1 与桌面端升级：70 条条目里的接口迁移与重启修复",
		excerpt: "整理 0.4.0 alpha.1 至 rc.1 四个预发布版本的条目结构、桌面端更新重启与凭据修复、Windows ARM64 与 Linux 终端命令变化，以及插件开发者需要对照的 Cordis 与 Agent 接口调整。",
		source_date: dateIso("2026-12-28", "06"),
		publishedAt: dateIso("2026-12-28", "06"),
		author: AUTHOR,
		fields: {
			column: "release",
			topic_slugs: JSON.stringify(["dsh-0-4-and-desktop"]),
			evidence_level: "official",
			tested_version: "",
			verified_at: "2026-12-28T00:00:00.000Z",
			key_facts: [
				"0.4.0-rc.1 发布于 2026-12-26 16:14 UTC，共 70 条：新增功能 3、体验优化 13、问题修复 22、其他变更 32。",
				"0.4.x 四个预发布版本：alpha.1（52 条）、alpha.2（19 条）、alpha.3（3 条）与 rc.1（70 条），均带 prerelease 标记。",
				"桌面端长连接导致的更新重启超时已修复，确认弹窗会提示将被中断的会话与后台任务。",
				"Cordis 服务键名分隔符由 . 改为 :（历史写法兼容）；ctx.on() 与 ctx.once() 仅接受 EventOptions 对象。",
				"Agent 创建改用 agents.create 代替 AgentLoop.create，启动接口迁至 AgentFactory.start。",
			].join("\n"),
			related_plugins: JSON.stringify([]),
			source_items: JSON.stringify([
				{ label: "官方 Release：dsh-v0.4.0-rc.1（70 条汇总）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1", date: "2026-12-26", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.4.0-alpha.1（52 条）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1", date: "2026-12-23", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.4.0-alpha.2（19 条）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2", date: "2026-12-26", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.4.0-alpha.3（3 条）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3", date: "2026-12-26", level: "官方条目" },
			]),
			featured_order: 1,
		},
		body: readMd("dsh-0-4-rc1-desktop-upgrade-notes.md"),
	},
	{
		collection: "blog_posts",
		slug: "plugin-uninstall-residue-evidence",
		title: "插件卸载之后剩下什么：4 份 L1 报告与对照样本的清点记录",
		excerpt: "对照 0004、0007、0029、0030 四份 TRACE-DSH 报告与 0032、0024 两组对照样本，逐项列出卸载命令返回成功后的目录残留、配置文件、凭据记录与自动回退证据。",
		source_date: dateIso("2026-12-28", "07"),
		publishedAt: dateIso("2026-12-28", "07"),
		author: AUTHOR,
		fields: {
			column: "evidence",
			topic_slugs: JSON.stringify(["plugin-security-and-residue", "trace-dsh-lab-notes"]),
			evidence_level: "tested",
			tested_version: "DSH 0.3.0-rc.2 / 0.3.0-rc.4；dsh-our-free-model 3.1.0、agentmemory 0.9.36、dsh-opencode-go 0.7.12、dsh-pentester 10.11.0、dsh-archive-manager 1.12.1",
			verified_at: "2026-12-28T00:00:00.000Z",
			key_facts: [
				"0004 卸载还原依赖包后，~/.dsh/our-free-model 仍残留 947 个文件 / 14.6MB，默认模型指向需改回。",
				"0007 非交互 remove --force 后保留 28MB 数据目录、cordis.patch.yml 与 AGENTS.md 两处配置及约 703MB npx 缓存。",
				"0029 凭据键 DSH_OPENCODE_GO_ACCOUNT_<32hex> 不随 remove 清除，需先在设置里删除账号再卸插件。",
				"0030 remove exit 0 后留存 272K / 26 文件目录与工作区明文凭据 credentials.jsonl；该报告 8 条任务全 pass。",
				"对照 0032：cordis.patch.yml 安装期改写行按 sha 逐位自动回退，两 profile 与装前逐字节一致。",
			].join("\n"),
			related_plugins: JSON.stringify([
				"ebony-vinyl-dsh-our-free-model",
				"rohitg00-agentmemory",
				"duskriver-dsh-opencode-go",
				"fb0sh-dsh-pentester",
				"michengai-dsh-archive-manager",
			]),
			source_items: JSON.stringify([
				{ label: "被测插件源码：Ebony-Vinyl/dsh-our-free-model（0004 残留主体）", url: "https://github.com/Ebony-Vinyl/dsh-our-free-model", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：rohitg00/agentmemory（0007 数据目录与缓存）", url: "https://github.com/rohitg00/agentmemory", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：Duskriver/dsh-opencode-go（0029 凭据键前缀）", url: "https://github.com/Duskriver/dsh-opencode-go", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：fb0sh/dsh-pentester（0030 卸载残留与明文凭据）", url: "https://github.com/fb0sh/dsh-pentester", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "对照插件源码：MichengAI/dsh-archive-manager（0032 配置自动回退对照）", url: "https://github.com/MichengAI/dsh-archive-manager", date: "2026-12-28", level: "被测源码仓库" },
			]),
			featured_order: 2,
		},
		body: readMd("plugin-uninstall-residue-evidence.md"),
	},
	{
		collection: "blog_posts",
		slug: "trace-dsh-field-notes-score-and-tasks",
		title: "TRACE-DSH 实验室记实：任务全 pass 为什么综合分只有 3.8",
		excerpt: "拆解 32 份已发布报告的任务条数分布、T 任务与五维 20 项的计分关系，以及视觉后端缺失、Python 路径硬编码、版本与文档错位等真实失分现场。",
		source_date: dateIso("2026-12-28", "08"),
		publishedAt: dateIso("2026-12-28", "08"),
		author: AUTHOR,
		fields: {
			column: "evidence",
			topic_slugs: JSON.stringify(["trace-dsh-lab-notes"]),
			evidence_level: "tested",
			tested_version: "TRACE-DSH v1.0；生产库 32 份已发布非 demo 报告（宿主覆盖 DSH 0.3.0-rc.2 至 0.3.0-rc.4）",
			verified_at: "2026-12-28T00:00:00.000Z",
			key_facts: [
				"32 份已发布报告的任务条数为 1–9 条不等，共 178 条测试记录，其中 39 条 manualIntervention 为 true。",
				"0030 的 8 条 T 任务全部 pass，综合分仍为 3.8：五维 20 个子项独立计分，安全与残留事实照样扣分。",
				"0019 与 0018 核心链路启动/接口失败，页面判定「不可用」而不展示综合总分，仅卸载还原任务通过。",
				"0027 为 4 pass / 1 unavailable，综合分 4.3；0024 补配视觉后端后重跑的两条任务记 manualIntervention: true。",
			].join("\n"),
			related_plugins: JSON.stringify([
				"liustack-modlens",
				"orderg-x-dsh-design-studio",
				"akira399-dsh-novel-writer",
				"wm-1688-dsh-workbench",
				"openartifactsai-open-artifacts",
				"fb0sh-dsh-pentester",
			]),
			source_items: JSON.stringify([
				{ label: "被测插件源码：fb0sh/dsh-pentester（0030，T-01..T-08 全 pass / 综合 3.8）", url: "https://github.com/fb0sh/dsh-pentester", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：liustack/modlens（0024，综合 4.3）", url: "https://github.com/liustack/modlens", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：OrderG-X/dsh-design-studio（0027，综合 4.3）", url: "https://github.com/OrderG-X/dsh-design-studio", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：akira399/dsh-novel-writer（0019，评级不可用）", url: "https://github.com/akira399/dsh-novel-writer", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：wm-1688/dsh-workbench（0018，评级不可用）", url: "https://github.com/wm-1688/dsh-workbench", date: "2026-12-28", level: "被测源码仓库" },
				{ label: "被测插件源码：openartifactsai/open-artifacts（0013，综合 3.8）", url: "https://github.com/openartifactsai/open-artifacts", date: "2026-12-28", level: "被测源码仓库" },
			]),
			featured_order: 3,
		},
		body: readMd("trace-dsh-field-notes-score-and-tasks.md"),
	},
	{
		collection: "blog_posts",
		slug: "remote-web-and-cua-boundaries",
		title: "远程连接与电脑操作：从 Web 配对到 CUA 默认开启的版本脉络与边界",
		excerpt: "按官方 Release 梳理 0.2.3-alpha.1 到 0.4.0-rc.1 的远程登录、设备配对、聊天模式与 Computer Use 变更，对照站内第 01 期群聊远程玩法的实跑状态。",
		source_date: dateIso("2026-12-28", "09"),
		publishedAt: dateIso("2026-12-28", "09"),
		author: AUTHOR,
		fields: {
			column: "play",
			topic_slugs: JSON.stringify(["remote-use-and-cua"]),
			evidence_level: "official",
			tested_version: "",
			verified_at: "2026-12-28T00:00:00.000Z",
			key_facts: [
				"0.2.3-alpha.1（2026-11-22）新增 Web 远程登录，支持独立登录链接与设备配对；0.3.0-rc.1 增加二维码与配对管理。",
				"聊天模式与 DeepSeek 会话导入首见于 0.3.0-alpha.1（2026-12-11），0.3.0-rc.3 修复聊天模式带入非预期工具的问题。",
				"CUA 开关三级跳：0.3.0-rc.2 可在内置插件配置手动开启，0.3.0-rc.3 起默认启用并显示虚拟指针。",
				"0.4.0 系列新增 CUA 暂停状态胶囊、鼠标相对位移，操作说明改为按需通过 cua 技能加载。",
				"本站玩法第 01 期当前 e2eTested 为 false，路线来自官方说明汇编，未做真实 IM 账号端到端绑定。",
			].join("\n"),
			related_plugins: JSON.stringify([]),
			source_items: JSON.stringify([
				{ label: "官方 Release：dsh-v0.2.3-alpha.1（Web 远程登录与配对）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.1", date: "2026-11-22", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.3.0-alpha.1（会话导入与聊天模式）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1", date: "2026-12-11", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.3.0-rc.1（Web 远程连接设置汇总）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1", date: "2026-12-12", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.3.0-rc.2（内置插件配置手动开启 CUA）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2", date: "2026-12-14", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.3.0-rc.3（默认启用 CUA 与虚拟指针）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3", date: "2026-12-16", level: "官方条目" },
				{ label: "官方 Release：dsh-v0.4.0-rc.1（CUA 暂停胶囊与 cua 技能）", url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1", date: "2026-12-26", level: "官方条目" },
				{ label: "本站玩法第 01 期：群聊远程使用方案（未实跑标注）", url: "https://www.agidsh.com/play/01-chat-group-remote/", date: "2026-12-23", level: "路线汇编" },
			]),
			featured_order: 4,
		},
		body: readMd("remote-web-and-cua-boundaries.md"),
	},
];
