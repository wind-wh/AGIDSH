/**
 * 评测过程记实（TRACE-DSH EVALUATION CHRONICLE）。
 * 把一次评测从供应链审查到上线验收的时间线、失败与重跑、环境前置、卸载回滚、产物与页面发布
 * 原样记录下来，挂在 /zh-CN/eval/{evalCode}/artifact/（评测报告内自动出现「评测过程记实」区块）。
 * 只登记真实评测；内容来自当时运行日志、收据与发布单，不美化失败步骤。
 */
export type ChronicleStatus = "ok" | "warn" | "fail" | "info";

export interface ChronicleMetric {
	label: string;
	value: string;
}

export interface ChronicleStep {
	/** 时间（Asia/Shanghai），如 12:12 或 17:33–17:37 */
	time: string;
	/** 阶段标签 */
	phase: string;
	title: string;
	status: ChronicleStatus;
	detail: string;
	metrics?: ChronicleMetric[];
	/** 证据（命令回执 / 日志数字 / 说明） */
	evidence?: string;
	/** 可选站内锚点或链接 */
	href?: string;
	hrefLabel?: string;
}

export interface EvalChronicle {
	title: string;
	summary: string;
	startedAt: string;
	endedAt: string;
	duration: string;
	reviewers: string;
	environment: string[];
	verdict: { label: string; note: string; tone: ChronicleStatus };
	steps: ChronicleStep[];
	takeaways: string[];
}

export const EVAL_CHRONICLES: Record<string, EvalChronicle> = {
	"AGIDSH-E-2026-0001": {
		title: "archify 实测 emdash-trial 运行时请求架构图",
		summary:
			"一次包含超时、补环境、临时产物丢失与同任务复现的完整 L1：从供应链审查到 headless 主任务，再到四门禁通过、评分 3.9 · ★★★☆☆、产物与 4 张验收截图原样归档上线。",
		startedAt: "2026-12-16 12:09",
		endedAt: "2026-12-16 13:53",
		duration: "约 1 小时 44 分（含超时重跑、复现归档与两次页面上线）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 22.24.0 · pnpm 12.29.0",
			"DSH 0.3.0-rc.2 headless · 模型 deepseek-chat",
			"chrome-headless-shell（Playwright 1259）+ 本地 sysroot 4 个共享库",
		],
		verdict: {
			label: "3.9 · ★★★☆☆",
			note: "T 4.0 / R 3.6 / A 3.9 / C 4.3 / E 3.9 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "12:09",
				phase: "供应链与静态审查",
				title: "核对 npm 包、仓库与 tarball",
				status: "ok",
				detail:
					"读取本地插件行、npm 元数据与 GitHub 仓库；@tt-a1i/archify-dsh@1.2.0 固定 commit af3aaf3c，0 运行依赖、无 preinstall/install/postinstall 脚本；包体 22.3MB、101 文件。发现 PR 功能会读 GH_TOKEN/GITHUB_TOKEN，以及交付时一次更新检查外联（可用 ARCHIFY_UPDATE_CHECK_DISABLED=1 关闭）。",
				metrics: [
					{ label: "版本", value: "1.2.0" },
					{ label: "运行依赖", value: "0" },
					{ label: "包体", value: "22.3MB" },
				],
				evidence: "preflight.mjs / npm view / GitHub API / tarball 静态扫描",
			},
			{
				time: "12:12",
				phase: "环境准备与安装",
				title: "补齐 pnpm 后装入 web 与 headless profile",
				status: "ok",
				detail:
					"WSL 起初没有 pnpm，dsh plugin add 报 spawn pnpm ENOENT；执行 corepack enable pnpm 后安装成功，两个 profile 都装入了 archify 1.2.0。",
				metrics: [
					{ label: "安装耗时", value: "4.3s" },
					{ label: "node_modules", value: "23MB" },
				],
				evidence: "dsh plugin --profile web/headless add 日志",
			},
			{
				time: "12:12–12:20",
				phase: "主任务 T-01",
				title: "headless 生成架构图：480s 超时（EXIT 124）",
				status: "fail",
				detail:
					"使用 archify 梳理 emdash-trial 的运行时请求链路；模型卡在布局连线优化与寻找浏览器上，480s 超时退出。图表产物已生成，但 finalize 与 browser-check 未收尾。如实记为 partial + 人工介入。",
				metrics: [
					{ label: "耗时", value: "480s（超时）" },
					{ label: "退出码", value: "EXIT 124" },
					{ label: "人工介入", value: "是" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-01",
			},
			{
				time: "12:21–12:24",
				phase: "补环境重跑 T-02",
				title: "补齐浏览器后 finalize + browser-check 通过",
				status: "ok",
				detail:
					"下载 chrome-headless-shell，并把 4 个缺失共享库（libnspr4 / libnss3 / libasound2t64 等）解包到本地 sysroot；设置 ARCHIFY_CHROME 后重跑最终交付命令，4.07s 内 validate / deliver / check / browser-check 四门禁全部通过。",
				metrics: [
					{ label: "耗时", value: "4.07s" },
					{ label: "四门禁", value: "全过" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-02",
			},
			{
				time: "12:25",
				phase: "评分与首次上线（R2）",
				title: "五维评分 3.9 · ★★★☆☆，数据 seed 上生产",
				status: "ok",
				detail:
					"按 TRACE-DSH 20 项逐项打分：T 4.0 / R 3.6 / A 3.9 / C 4.3 / E 3.9 → 3.9 · ★★★☆☆；未做 3 次重复与负样本触发测试，报告与页面如实标注局限。生产备份 data.db.bak-r2-20261216-122526 后写入评测并验证详情页、API、首页与 /picks 徽章。",
				metrics: [
					{ label: "总分", value: "3.9 · ★★★☆☆" },
					{ label: "备份", value: "data.db.bak-r2" },
				],
				evidence: "release V1.0.0-R2.md · verify-live 全 PASS",
			},
			{
				time: "12:44",
				phase: "意外与补救",
				title: "WSL 重启清空 /tmp，首跑产物丢失",
				status: "warn",
				detail:
					"首跑生成的 989,923B HTML 与 sysroot 只存在 /tmp，WSL 重启后被清空。没有隐瞒或改写首跑记录：评测分数与结论保留，补做一次同任务复现归档，并在报告与产物页公开说明字节与布局差异。",
				metrics: [
					{ label: "丢失产物", value: "989,923B" },
					{ label: "原因", value: "WSL 重启清空 /tmp" },
				],
				evidence: "评测 JSON note · 产物页归档说明",
			},
			{
				time: "12:48–12:52",
				phase: "复现归档 T-03",
				title: "同任务重放 292s，产出可归档副本",
				status: "ok",
				detail:
					"用同一任务、同一插件 1.2.0、同一 DSH 0.3.0-rc.2 在持久目录重放：292s 完整结束（EXIT 0），产出 emdash-request-flow.html 972,442B；图中 18 个组件、26 条连线、4 张说明卡；review-2 四门禁全过（finalize 2.7s，诊断 0 条）。",
				metrics: [
					{ label: "耗时", value: "292s" },
					{ label: "产物", value: "972,442B" },
					{ label: "结构", value: "18 组件 / 26 连线 / 4 卡片" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-03 · review-2 收据",
				href: "#a-request-flow",
				hrefLabel: "看归档产物 ↑",
			},
			{
				time: "12:53",
				phase: "产物归档与登记",
				title: "原样存入 public/artifacts 并登记指纹",
				status: "ok",
				detail:
					"HTML 逐字节归档到 public/artifacts/AGIDSH-E-2026-0001/，在 eval-artifacts.ts 登记文件大小与 SHA-256（15c1a4c8566a…）；评测 JSON 增补 T-03「复现归档」并在 note 写明首跑 989,923B 与复现 972,442B 的差异。",
				metrics: [{ label: "SHA-256", value: "15c1a4c8…" }],
				evidence: "public/artifacts/AGIDSH-E-2026-0001/emdash-request-flow.html",
			},
			{
				time: "12:59–13:01",
				phase: "页面发布（R3）",
				title: "产物子页与报告区块上线",
				status: "ok",
				detail:
					"生产构建 2m27s 并重启 emdash；上线 /zh-CN/eval/AGIDSH-E-2026-0001/artifact/：iframe sandbox 预览、全屏/下载、SHA-256、归档说明与阅读边界；报告 Tab 与独立评测页自动出现「实测产物」区块；sitemap 收录。",
				metrics: [
					{ label: "构建", value: "2m27s" },
					{ label: "子页", value: "200 · 19,190B（当时）" },
				],
				evidence: "release V1.0.0-R3.md",
			},
			{
				time: "13:42–13:53",
				phase: "截图入档（R4）",
				title: "4 张浏览器验收截图也归档为产物",
				status: "ok",
				detail:
					"按「截图也算产物」把 review-2 的 visual-check 截图（1440×900 与 2048×1320 各浅/深）逐字节归档到 screenshots/，登记尺寸、主题、字节与 SHA-256；产物子页新增 2×2 验收截图画廊与打开原图/下载按钮；poster.png 与 1440×900 浅色截图逐字节一致。",
				metrics: [
					{ label: "截图", value: "4 张" },
					{ label: "体积", value: "139,518 / 162,506 / 213,049 / 249,922B" },
				],
				evidence: "release V1.0.0-R4.md",
				href: "#screenshots",
				hrefLabel: "看验收截图 ↓",
			},
			{
				time: "评分后",
				phase: "卸载与回滚验证",
				title: "两个 profile 卸载后恢复原状",
				status: "ok",
				detail:
					"dsh plugin --profile web remove @tt-a1i/archify-dsh 后 node_modules 从 23MB 降到 20K；profile 的 package.json 与安装前备份只差一个空 dependencies 字段；headless profile 恢复原始两份 bundle。",
				metrics: [{ label: "node_modules", value: "23MB → 20K" }],
				evidence: "卸载前后 diff",
			},
		],
		takeaways: [
			"产物要先落持久盘（如 ~/agidsh-eval-runs/<code>/），/tmp 不能是唯一存放处；首跑丢产物时用同任务复现并公开字节差异，不悄悄改写历史。",
			"视觉门禁类插件（archify）的浏览器依赖是必需前置：Chrome + 缺失共享库要提前备好，否则主任务会卡在收尾阶段。",
			"一条评测上线不等于过程结束：产物、截图、归档、指纹与页面发布都是评测过程的一部分，时间线要一并记录。",
		],
	},
	"AGIDSH-E-2026-0002": {
		title: "nuwa-skill 蒸馏段永平视角（含两次中断的补测）",
		summary:
			"女娲人物思维蒸馏技能的实机过程：277s 完成主任务却没过自带质检，补测一路撞上 API 余额耗尽与 10 分钟超时，最后用本机 DSH 客户端的 WorkBuddy 模型跑通负样本并彻底卸载回滚。",
		startedAt: "2026-12-16 17:22",
		endedAt: "2026-12-16 17:50",
		duration: "约 28 分钟（含主任务 277s、两次补测中断与跨 WSL/Windows 双端验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"主测：Ubuntu 26.04（WSL2）· Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2 headless · deepseek-chat",
			"补测/负样本：Windows 客户端内置 DSH 0.3.0-rc.2 CLI · Node 24.22.3 · WorkBuddy 模型 deepseek-v4.1-flash",
			"安装包：仓库源码 npm pack 的 huashu-nuwa-2.0.1.tgz（1.1MB / 178 文件）",
		],
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 4.0 / R 3.5 / A 3.9 / C 3.6 / E 3.4 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "17:22",
				phase: "预检与建队列",
				title: "按清单开始第 2 项，绕开 WSL 的 GitHub 连接问题",
				status: "info",
				detail:
					"评测队列第 2 项指向 alchaincyf-nuwa-skill。WSL 直连 GitHub clone 三次超时失败，改由 Windows 侧下载仓库 zip（40.8MB）再复制进持久目录解包；仓库 git 42MB 里多为 promo/assets 等宣传素材，实际 npm pack 仅 1.1MB。",
				metrics: [
					{ label: "仓库", value: "42MB / 205 文件" },
					{ label: "安装包", value: "1.1MB / 178 文件" },
				],
				evidence: "codeload zip · npm pack",
			},
			{
				time: "17:27",
				phase: "供应链与静态审查",
				title: "MIT 零依赖，但版本元数据两处不一致",
				status: "ok",
				detail:
					"GitHub alchaincyf/nuwa-skill（MIT，40,560 星），固定 commit f6bd92f9；package.json 2.0.1、无依赖、无安装脚本；4 个脚本只用 Python 标准库；唯一外部命令是可选字幕脚本调用 yt-dlp。仓库无 CHANGELOG，且 package.json 写 2.0.1 而 SKILL.md metadata 写 2.0.2。",
				metrics: [
					{ label: "依赖", value: "0" },
					{ label: "安装脚本", value: "无" },
					{ label: "版本", value: "2.0.1 vs 2.0.2" },
				],
				evidence: "grep / package.json / SKILL.md frontmatter",
			},
			{
				time: "17:28–17:33",
				phase: "安装与主任务 T-01",
				title: "277s 产出 13 文件 / 136KB 的段永平视角 Skill",
				status: "ok",
				detail:
					"本地 tarball 装入 web 与 headless 各约 2s（node_modules 3.1MB）；headless 实跑「使用女娲把段永平蒸馏成可运行人物视角 Skill」277s 完成（EXIT 0，日志 100,582B），产出 SKILL.md 349 行 + 8 份调研底稿 + casebook + voice + FIDELITY，共 13 文件 136KB。",
				metrics: [
					{ label: "安装", value: "约 2s" },
					{ label: "主任务", value: "277s" },
					{ label: "产物", value: "13 文件 / 136KB" },
				],
				evidence: "trace://AGIDSH-E-2026-0002/T-01",
			},
			{
				time: "17:33",
				phase: "自带质检复核",
				title: "quality_check.py 判 5 项必须修未过",
				status: "warn",
				detail:
					"用插件自带 scripts/quality_check.py 复查产物：5 项必须修未过（运行纪律缺「先翻案例/可退出/原话带出处/点破盲区」、常见误读 0 条、带出处原话样本仅 1 段、案例卡 0 张、未写调研时间），另有 2 项提醒。T-01 任务本身算完成，但完成质量保守记 3.5。",
				metrics: [
					{ label: "必须修", value: "5 项 ✗" },
					{ label: "提醒", value: "2 项 !" },
				],
				evidence: "quality-check.txt",
			},
			{
				time: "17:33–17:37",
				phase: "补测 T-02a（WSL）",
				title: "允许读手册并自检后重跑：3m40s 遇 API 余额耗尽",
				status: "fail",
				detail:
					"第二轮提示词允许读取技能参考手册并执行自检脚本。运行 3 分 40 秒时 DeepSeek API 返回 402 + QUOTA: Insufficient Balance（request_id 2b00885c…），会话中断，只落下 8 份 research 底稿，没有 SKILL.md。属于外部凭据问题，不算插件崩溃，但该测试只能记 partial。",
				metrics: [
					{ label: "状态", value: "QUOTA: Insufficient Balance" },
					{ label: "产出", value: "8 份 research，无 SKILL.md" },
				],
				evidence: "run-r02/headless.log 尾部",
			},
			{
				time: "17:37",
				phase: "切换评估运行环境",
				title: "启用本机 DSH 客户端的独立 headless 与 WorkBuddy 模型",
				status: "info",
				detail:
					"本机已安装的 DeepSeek Harness 客户端（D:\Program Files\DeepSeek Harness）自带同版本 0.3.0-rc.2 的 dsh CLI；为 Windows headless profile 安装 dsh-connect-workbuddy 并指定 provider=workbuddy / model=deepseek-v4.1-flash，复用 WorkBuddy 登录态，不再依赖余额不足的 DeepSeek API Key。",
				metrics: [
					{ label: "DSH", value: "0.3.0-rc.2（客户端内置）" },
					{ label: "模型", value: "deepseek-v4.1-flash" },
				],
				evidence: "dsh --version · headless 健康检查 OK",
			},
			{
				time: "17:39–17:48",
				phase: "补测 T-02b（Windows）",
				title: "10 分钟仍未收尾，被评估工具超时终止",
				status: "fail",
				detail:
					"同一补测任务在 Windows headless 中运行；期间模型自行展开多路调研（子代理）并联网检索，10 分钟仍未写出 SKILL.md，只写出 5 份 research 底稿与 1 个 .write-test 探针文件。工具超时终止。该次失败不能归因于插件崩溃，但说明完整流程耗时可能超过 10 分钟，稳定性按校准给 3.0。",
				metrics: [
					{ label: "运行", value: "600s（工具超时）" },
					{ label: "产出", value: "5 份 research，无 SKILL.md" },
				],
				evidence: "win-r02/headless.log（159,666B）",
			},
			{
				time: "17:49",
				phase: "负样本 T-03",
				title: "简单算术没有误触发女娲",
				status: "ok",
				detail:
					"在 Windows headless 让模型只回复一行「2+3=5」，明确禁止创建/修改文件与调用技能或工具：5.7s 直接返回，未加载女娲，目录内无新增文件。模糊需求触发（如「我想提升决策质量」）未测，trigger 按上限给 3.5。",
				metrics: [
					{ label: "耗时", value: "5.7s" },
					{ label: "触发", value: "未触发" },
				],
				evidence: "trace://AGIDSH-E-2026-0002/T-03",
			},
			{
				time: "17:49",
				phase: "卸载与回滚验证",
				title: "WSL 两 profile 与 Windows headless 均卸干净",
				status: "ok",
				detail:
					"WSL web/headless 与 Windows headless 执行 remove huashu-nuwa：WSL package.json 与安装前备份逐字节一致，node_modules 3.1MB→20K，无 *nuwa* 残留；Windows headless 移除后只保留评估所需的 dsh-connect-workbuddy。",
				metrics: [{ label: "node_modules", value: "3.1MB → 20K" }],
				evidence: "卸载前后 package.json diff",
			},
			{
				time: "17:50",
				phase: "评分与上线",
				title: "3.7 · ★★★☆☆，生产 seed 后 23 项线上验收全过",
				status: "ok",
				detail:
					"五维 T 4.0 / R 3.5 / A 3.9 / C 3.6 / E 3.4 → 总分 3.7 · ★★★☆☆；生产备份 data.db.bak-nuwa-20261216-175047 后执行 eval:init 与 seed:eval --publish 写入 AGIDSH-E-2026-0002；verify-live 24 项全 PASS，/picks 与首页徽章切为 3.7 · ★★★☆☆，红线 demo=0。",
				metrics: [
					{ label: "总分", value: "3.7 · ★★★☆☆" },
					{ label: "线上验收", value: "23 项 ALL PASS" },
				],
				evidence: "release 记录 · verify-live.sh",
			},
		],
		takeaways: [
			"补测时先确认外部依赖（API 余额、时限、模型供应方），否则中断会被误记到插件头上；评测记录要把外部故障单列出来。",
			"成品质量不能只看「文件产出齐不齐」：用插件自带质检复核，才能发现 5 项必须修未过。",
			"评测环境本身也是过程证据：主测在 WSL DeepSeek API、补测在 Windows 客户端 WorkBuddy 模型，双方 DSH 版本一致（0.3.0-rc.2），报告里要写清楚。",
		],
	},
	"AGIDSH-E-2026-0003": {
		title: "huashu-design 为 AGIDSH 做三版视觉方向稿",
		summary:
			"设计技能的真实一轮：13 分 29 秒产出三版 1440×900 单文件 HTML 方向稿与完整取舍记录，但技能强制「三方向审批门」没走到终稿；沙箱拒绝 PowerShell，使截图、lint、polish 脚本全部缺席。",
		startedAt: "2026-12-16 18:00",
		endedAt: "2026-12-16 18:17",
		duration: "约 17 分钟（主任务 809s + 补截初稿截图与卸载验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Windows 11 · 本机 DSH 客户端内置 CLI 0.3.0-rc.2 · Node 24.22.3 · pnpm 11.28.5",
			"WorkBuddy 模型 deepseek-v4.1-flash（评估专用 headless profile，未动桌面 profile）",
			"安装包：仓库源码 npm pack 的 huashu-design-3.5.0.tgz（41MB / 464 文件）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.5 / A 3.8 / C 3.8 / E 3.1 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "18:00",
				phase: "预检与打包",
				title: "仓库 49MB、安装包 41MB：一个重型设计技能",
				status: "info",
				detail:
					"从 Windows 侧下载仓库 zip（40.8MB，解包 49MB / 496 文件）；npm pack 得 huashu-design-3.5.0.tgz 41MB / 464 文件（assets 350 / references 48 / scripts 35 / demos 23）。package.json 3.5.0 与 SKILL.md 3.5.0 一致，MIT；依赖 pdf-lib / playwright / pptxgenjs。",
				metrics: [
					{ label: "安装包", value: "41MB / 464 文件" },
					{ label: "运行依赖", value: "3（装后 +26 包）" },
				],
				evidence: "npm pack · package.json · cordis.patch.yml",
			},
			{
				time: "18:01",
				phase: "供应链与静态审查",
				title: "核心干净，但脚本面大、部分能力会联网",
				status: "ok",
				detail:
					"无 preinstall/install/postinstall 脚本，未见 eval/new Function、凭据路径或混淆代码。需注意：render-video-seek.js 用 child_process 调 ffmpeg；scripts/cloud/ai-review-video.py 可把视频发到火山方舟（需 ARK_API_KEY，.env.example 已写明）；fetch_images.py / gen_image.py 需用户显式提供 URL/Key。未做全量逐文件审计。",
				metrics: [
					{ label: "脚本", value: "35 个" },
					{ label: "安装钩子", value: "无" },
				],
				evidence: "grep / package.json / scripts 抽查",
			},
			{
				time: "18:02–18:14",
				phase: "安装与主任务 T-01",
				title: "安装 13.3s；主任务 809s 交付三版初稿后停住",
				status: "warn",
				detail:
					"Windows headless 安装 +26 包、node_modules 103MB。主任务要求为 AGIDSH 做 1440×900 单文件 HTML；809s 后 EXIT 0，产出 brand-spec.md、product-facts.md、directions.md、polish-log.md、direction-approved.md 与三版 HTML 初稿（dir-1 24,629B / dir-2 18,555B / dir-3 27,211B），但没有 out/agidsh-home.html 终稿——技能强制先给三方向且 direction-approved.md 需记录用户选择原话，headless 单轮无人在场即停在「请选 A/B/C」。",
				metrics: [
					{ label: "安装", value: "13.3s / 103MB" },
					{ label: "主任务", value: "809s / EXIT 0" },
					{ label: "交付", value: "3 版初稿，无终稿" },
				],
				evidence: "trace://AGIDSH-E-2026-0003/T-01 · win-r01/headless.log（389,428B）",
			},
			{
				time: "18:14",
				phase: "环境阻断与诚实降级",
				title: "PowerShell 被沙箱 ACL 拒绝，门禁脚本全部未跑",
				status: "fail",
				detail:
					"DSH 沙箱内 PowerShell 执行报 SetNamedSecurityInfoW failed (Win32 5)，无法运行 learn.py / design_lint.py / polish.py / verify.py 与浏览器截图。模型没有伪造通过：在 polish-log.md 与 direction-approved.md 中明确写出「截图、polish、lint、verify 均未跑，仅做代码审校，待环境恢复补跑」。",
				metrics: [
					{ label: "受阻脚本", value: "learn / lint / polish / verify / 截图" },
					{ label: "造假", value: "无（如实披露）" },
				],
				evidence: "polish-log.md · direction-approved.md「未做 / 待补」",
			},
			{
				time: "18:15",
				phase: "评测员补证",
				title: "Edge 无头补截三版初稿用于目检",
				status: "info",
				detail:
					"评测员用本机 Edge 无头对三版初稿各截 1440×900 截图（dir-1 271,391B / dir-2 208,025B / dir-3 154,508B）：三版均为 1440×900 可完整渲染的单文件 HTML；dir-3「工作台即首页」有左侧频道栏、中央提问框与右侧三步上手，dir-1 深色插件母舰底部有四张插件卡。截图仅用于评测目检，不宣称为技能自产。",
				metrics: [
					{ label: "截图", value: "3 张（评测员补截）" },
					{ label: "画布", value: "1440×900" },
				],
				evidence: "win-r01/shots/dir-1..3.png",
			},
			{
				time: "18:16",
				phase: "卸载与回滚验证",
				title: "卸载后配置还原、依赖 103MB→6.7MB",
				status: "ok",
				detail:
					"Windows headless 执行 dsh plugin remove huashu-design：package.json 恢复为仅含 dsh-connect-workbuddy；node_modules 103,130,223B → 6,667,806B；*huashu* 过滤无残留。",
				metrics: [{ label: "node_modules", value: "103MB → 6.7MB" }],
				evidence: "卸载前后 package.json diff",
			},
			{
				time: "18:17",
				phase: "评分与上线",
				title: "3.6 · ★★★☆☆；详情页评测报告上线",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.5 / A 3.8 / C 3.8 / E 3.1 → 总分 3.6 · ★★★☆☆。低分项：T-01 未交付终稿（completion 2.5）、耗时与包体（cost 2.5）、沙箱脚本失败；高分项：三版初稿设计完成度（delight 4.0）、卸载与恢复（reversibility 4.5）。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "1 条（partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0003.json",
			},
		],
		takeaways: [
			"设计类技能可能是「人在环」流程：强制三方向审批在 headless 单轮里不会自动前进，用来做评测时要预留第二轮选方向。",
			"Windows 沙箱拦截 PowerShell 时，技能的设计自检链会整体失效；评测环境需要额外确认脚本可执行权限。",
			"注册为可运行产物需看最终文件是否落在约定路径；只有方向稿时，完成度不能按「能打开」算满分。",
		],
	},
	"AGIDSH-E-2026-0004": {
		title: "dsh-our-free-model：不填 Key 的免费模型通道，先要一个 Bun",
		summary:
			"模型路由插件的真实一轮：装完 1.7 秒，但首跑先撞两道门——Kilo 免费池在本机出口不出现，OpenCode 免费通道要本机 Bun。补上便携 Bun 1.4.5 后，免费模型 9.1 秒答出 OK、10.8 秒读文件算对 50；卸载时程序干净、数据目录留下 14.6MB。",
		startedAt: "2026-12-16 20:33",
		endedAt: "2026-12-16 20:50",
		duration: "约 17 分钟（安装 1.7s + 4 次模型尝试 + 卸载回滚验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Windows 11 · 本机 DSH 客户端内置 CLI 0.3.0-rc.2 · headless profile（评估专用，未动桌面 profile）",
			"provider: our-free-model（cordis.patch.yml 指定）· 模型 deepseek-v4.1-flash-free",
			"便携 Bun 1.4.5（OUR_FREE_MODEL_BUN）· 插件 @ebony-vinyl/dsh-our-free-model 3.1.0（npm tarball 2.99MB / 155 文件）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.1 / A 3.9 / C 3.8 / E 3.4 · gateResult=warn（安全与国内可用提示，无封顶）",
			tone: "ok",
		},
		steps: [
			{
				time: "20:33",
				phase: "预检与供应链",
				title: "98,928 星、零依赖、9.6MB：一个功能很多的模型 provider",
				status: "info",
				detail:
					"npm 固定 @ebony-vinyl/dsh-our-free-model@3.1.0（2026-12-13 发布，2.99MB tarball，解包 9.62MB / 155 文件，MIT，0 依赖、0 安装脚本）；GitHub Ebony-Vinyl/dsh-our-free-model 98,928 星，main 已到 3.1.2（12-16 提交 d83417d9）。README 28KB 宣称：装上后模型选择器多出一组免费模型，无需账号/Key，另有 10 个账号渠道与 77 家聚合 Key 渠道。",
				metrics: [
					{ label: "包体", value: "9.62MB / 155 文件" },
					{ label: "运行依赖", value: "0" },
					{ label: "安装脚本", value: "无" },
				],
				evidence: "preflight.mjs · npm view · GitHub API",
			},
			{
				time: "20:33",
				phase: "静态安全审查",
				title: "未见恶意行为；但包内有大块预打包物与封存凭据段",
				status: "warn",
				detail:
					"grep 未发现 eval/new Function；无浏览器 Cookie 读取；src/subscriptions.js 的 NATIVE 只读 ~/.codex/auth.json、~/.claude/.credentials.json、~/.gemini/oauth_creds.json，且仅在显式 discover/importLocal 时触发。需注意：vendor/channel-pack/pack.js 2.8MB、vendor/ofm-native/*.json.gz 0.94MB、client.js 1MB；src/vault.js 内含 AES-256-GCM 封存凭据（仅 DSH shell 门禁解锁）；启动会探测出口 IP（api.ipify/ipinfo/ipapi），自管安装默认每 6 小时查更新。更新清单带 Ed25519 签名与 pinned 公钥。",
				metrics: [
					{ label: "危险调用", value: "未发现 eval/new Function" },
					{ label: "预打包物", value: "2.8MB + 0.94MB + 1MB" },
				],
				evidence: "grep · src/subscriptions.js L16-20 · src/vault.js L1-22",
			},
			{
				time: "20:34",
				phase: "安装到 headless",
				title: "1.7 秒装好、node_modules +9.6MB",
				status: "ok",
				detail:
					"备份 package.json / cordis.patch.yml 后，dsh plugin --profile headless add 本地 npm tarball：1.7s，+1 包，node_modules 6,667,806B → 16,293,403B，仅有 peerDependencies 警告；package.json 的 dsh.profile.bundles 自动追加 @ebony-vinyl/dsh-our-free-model。",
				metrics: [
					{ label: "安装耗时", value: "1.7s" },
					{ label: "体积增量", value: "9.6MB" },
				],
				evidence: "dsh plugin add 输出 · package.json",
			},
			{
				time: "20:34",
				phase: "T-01 · Kilo 免费池",
				title: "失败：Kilo 模型在本机出口不可用",
				status: "fail",
				detail:
					"把 agent-default-model 指向 provider: our-free-model / model: kilo-auto/free，headless 23s 后 EXIT 1：「SERVER: our free model does not serve \"kilo-auto/free\" on this egress」。此时插件 catalog.json 里只有 OpenCode 免费通道的模型，没有 Kilo 条目；直接访问 Kilo 公共网关 /models 却能看到 kilo-auto/free 等 12 个免费模型，说明插件侧在本机出口没有把它纳入可用目录。",
				metrics: [
					{ label: "尝试", value: "1 次 / 23s" },
					{ label: "结果", value: "EXIT 1" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-01 · win-t01/headless.log",
			},
			{
				time: "20:35",
				phase: "T-02 · OpenCode 免费通道（无 Bun）",
				title: "失败但报错可操作：免费通道需要本机 Bun",
				status: "fail",
				detail:
					"改配置 provider: our-free-model / model: deepseek-v4.1-flash-free，headless 14.7s 后 EXIT 1，返回中英双语错误：OpenCode 免费车道推理需要本机 Bun，请安装 Bun 或把路径写进 OUR_FREE_MODEL_BUN，也给出了 OUR_FREE_MODEL_FREE_TRANSPORT=node 回退，并预告上游可能 403/429。README「快速开始」并未提 Bun 前置。",
				metrics: [
					{ label: "尝试", value: "1 次 / 14.7s" },
					{ label: "报错", value: "缺 Bun（给出修复指引）" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-02 · win-t02/headless.log",
			},
			{
				time: "20:38–20:40",
				phase: "评测环境补齐",
				title: "取便携 Bun 1.4.5，不装全局、不污染系统",
				status: "info",
				detail:
					"从 npm @oven/bun-windows-x64@1.4.5 取到 bun.exe（115MB），解到临时目录后以 OUR_FREE_MODEL_BUN 指向它；未做全局安装，Windows headless profile 的包清单不变。",
				metrics: [{ label: "Bun", value: "1.4.5 便携版 / 115MB" }],
				evidence: "~/.tmp_bun/package/bin/bun.exe --version → 1.4.5",
			},
			{
				time: "20:40–20:41",
				phase: "T-03 / T-04 · 补 Bun 后复测",
				title: "免费模型真的通了：答 OK 9.1s，读文件算 50 10.8s",
				status: "ok",
				detail:
					"T-03 同模型、同问题（只回复 OK）：9.1s，EXIT 0，输出 OK（带简化 reasoning 段）。T-04 新任务：读取当前目录 input.txt（alpha 17 / beta 25 / gamma 8）求和，10.8s，EXIT 0，正确输出 50，日志显示它经 MCP 的 read 工具读取了文件。插件 stats.json 记录：requests=9、failedRequests=4、logical turns=13/failed=8；deepseek-v4.1-flash-free 累计输入 31,591 tokens、输出 313、ttft 均值 16,277ms。",
				metrics: [
					{ label: "T-03", value: "9.1s / EXIT 0 / OK" },
					{ label: "T-04", value: "10.8s / EXIT 0 / 50" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-03 · T-04 · win-t03/t04/headless.log",
			},
			{
				time: "20:42–20:43",
				phase: "卸载与回滚",
				title: "程序卸载干净，但留下 947 文件 / 14.6MB 数据目录",
				status: "warn",
				detail:
					"remove @ebony-vinyl/dsh-our-free-model 后 package.json 恢复为仅 dsh-connect-workbuddy，node_modules 回到 6,667,806B，无 *free-model* 残留；恢复 cordis.patch.yml 备份后默认模型（WorkBuddy）3.3s 正常回复 OK（T-05）。但 ~/.dsh/our-free-model 仍存在：947 文件 / 14,615,445B，含 catalog/settings/stats、availability.json 与解包的原生市场产物。",
				metrics: [
					{ label: "node_modules", value: "16.29MB → 6.67MB" },
					{ label: "数据残留", value: "947 文件 / 14.6MB" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-05 · 卸载前后对比",
			},
			{
				time: "20:45",
				phase: "评分与上线",
				title: "3.6 · ★★★☆☆：能用且透明，但前置与残留拉低体验",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.1 / A 3.9 / C 3.8 / E 3.4 → 总分 3.6 · ★★★☆☆。加分：隐私/边界文档极透明（boundary 4.0）、免费通道实测能用且支持工具调用（completion 3.5）、工程规范（structure/docs 4.0）。扣分：安装需额外 Bun（install 3.0）、仅 2 次成功且无重复（stability 3.0）、卸载留 14.6MB（reversibility 3.0）、首跑失败与延迟/体积（cost 3.0）。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "5 条（2 fail / 3 pass）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0004.json",
			},
		],
		takeaways: [
			"「不填 Key 就能免费用模型」在 2026-12 的国内网络下实测成立；OpenCode 免费通道的前置是本机 Bun。装好后仍需确认运行时前置是否齐全。",
			"模型 provider 类插件在 headless 下需改 provider/model 才能验证；Kilo 免费池在本次出口被拒（does not serve on this egress），实测可用的是 deepseek-v4.1-flash-free。",
			"免费池的 prompt 可能被上游记录：不要发送密钥或商业机密；卸载后 ~/.dsh/our-free-model 残留约 15MB，需手工删除。",
			"免费通道首字延迟均值约 16 秒、极简任务 9–11 秒；免费额度与上游可达性不由插件控制；本评测未做与自有 Key 的对照。",
		],
	},
	"AGIDSH-E-2026-0005": {
		title: "dsh-market 1.88.3 插件市场首测：装上能开，目录接口卡住",
		summary:
			"WSL 双 profile（web + headless）实测 dshmarket 1.88.3：安装 16s/5s、web 服务 3s 启动、自带 status/installed/check/catalogs 接口全通，但核心的 /dsh-market/registry 公共目录两次请求（25s、100s）均 0 字节超时，浏览/搜索/一键安装未完成；卸载干净只留 79B 计数状态。",
		startedAt: "2026-12-16 21:59",
		endedAt: "2026-12-16 22:12",
		duration: "约 13 分钟（安装 16s + headless 4s + web 探测 + 两次 registry 超时 125s + 卸载）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2（WSL web + headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"对象：npm dshmarket@1.88.3（tarball 1,242,711B / 解包 4,409,524B / 171 文件）；GitHub dsh-market/dsh-market tag v1.88.3 → commit ac4f300aed6984f940be8a7477b475eb065be60e",
		],
		verdict: {
			label: "3.5 · ★★★☆☆",
			note: "T 3.6 / R 3.1 / A 3.8 / C 4.0 / E 2.9 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "21:59",
				phase: "供应链与静态审查",
				title: "npm/Release/tag 三处对齐，171 文件无 eval/new Function",
				status: "ok",
				detail:
					"npm dshmarket@1.88.3（2026-12-15 发布，maintainer fkysly，258 个历史版本，运行依赖仅 js-yaml/undici，无 postinstall）；GitHub Release v1.88.3 资产 1,242,711B（sha256 05df0100…）；仓库 14,896 星 MIT；解包 171 文件 4,409,524B，grep 无 eval/new Function/execSync，child_process 仅用于 pnpm/dsh plugin/git/gh auth token/重启。",
				metrics: [
					{ label: "解包", value: "4.41MB / 171 文件" },
					{ label: "依赖", value: "2 运行依赖 / 0 安装脚本" },
				],
				evidence: "npm view · GitHub API · tarball 静态 grep",
			},
			{
				time: "22:00",
				phase: "隐私与权限面",
				title: "默认开启每日匿名计数，权限面宽但功能相称",
				status: "warn",
				detail:
					"lib/telemetry.js：每 UTC 日一次 POST 到 https://t.dshmarket.com/v1/ping，仅含随机安装 ID、市场版本、DSH 版本、端类型、区域、是否打开过市场；可用设置或 DSH_MARKET_TELEMETRY=0 关闭。lib/npmrc.js 只解析 npm registry 凭据映射；lib/gist.js 仅在用户触发 Gist 同步时 spawn `gh auth token`；重启要求环回来源；client/client.js 1.45MB 未逐行审计。",
				metrics: [
					{ label: "匿名计数", value: "默认开 / 可关" },
					{ label: "client.js", value: "1.45MB（未逐行）" },
				],
				evidence: "lib/telemetry.js L8-66 · lib/npmrc.js L159-206 · lib/gist.js L174",
			},
			{
				time: "22:01–22:02",
				phase: "安装到 WSL 双 profile",
				title: "web 16s / headless 5s 装好，node_modules +7.26MB",
				status: "ok",
				detail:
					"备份 package.json 后：`dsh plugin --profile web add dshmarket@1.88.3` EXIT 0 / 16s（pnpm Done in 8.2s，+4 包），node_modules 2,124B→7,267,144B；headless add EXIT 0 / 5s（pnpm 47ms 复用 store），7,267,159B。两 profile bundles 自动追加 dshmarket，各有 1 个 @deepseek-ai/cordis peer 警告。",
				metrics: [
					{ label: "web 安装", value: "16s / 8.2s pnpm" },
					{ label: "headless 安装", value: "5s / 47ms" },
					{ label: "体积", value: "node_modules → 7.27MB" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/{web,headless}-package.json.bak · install 日志",
			},
			{
				time: "22:04",
				phase: "headless 加载",
				title: "装入市场后普通任务 4s EXIT 0 输出 OK",
				status: "ok",
				detail:
					"run-headless.sh（TOKENPLUS_API_KEY 自动注入）跑「只回复 OK 两个字母」：EXIT 0 / 4s / headless.log 3B=OK；说明 headless 下插件不会拖垮启动，但也没有 UI 价值。",
				metrics: [
					{ label: "EXIT", value: "0" },
					{ label: "耗时", value: "4s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t01-headless/headless.log",
			},
			{
				time: "22:03–22:07",
				phase: "dsh web 启动与接口探测",
				title: "3s 起服务，status/installed/check/catalogs 全 200",
				status: "ok",
				detail:
					"`dsh --profile web --no-open --port 4400 --host 127.0.0.1` 3s 就绪；token 换 cookie 后 GET / 得 49,856B HTML（title DeepSeek Harness，含 dshmarket 资源）；/dsh-market/status 200（version 1.88.3、pnpm true、regions global/china、anonymousCount true）；/installed 200（dshmarket 1.88.3、activation live via bundle patch、diagnostics findings []）；/check 200（38,272B）；/catalogs 200（publicCatalog enabled）。未知路径 /dsh-market/nope → 404。",
				metrics: [
					{ label: "启动", value: "3s" },
					{ label: "根页", value: "49,856B / 200" },
					{ label: "诊断", value: "/check 38,272B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t02-web/（root.html · status.json · installed.json · self.json=/check · catalogs.json）",
			},
			{
				time: "22:03 / 22:06",
				phase: "公共目录抓取（核心失败面）",
				title: "GET /dsh-market/registry 25s、100s 两次均 0 字节超时",
				status: "fail",
				detail:
					"web 正常运行时请求 /dsh-market/registry：第一次 curl -m 25 超时（curl 28，0 bytes），第二次放宽到 100s 仍超时（HTTP 000，0 bytes），期间无任何错误 JSON 或降级目录返回；因此目录浏览、搜索与一键安装（install 路由同样先 await loadRegistry()）均无法在本环境完成。同期 awesome-dsh-plugin.com / registry.npmjs.org / dshmarket.com 直连可达（3–6s）。",
				metrics: [
					{ label: "25s 尝试", value: "超时 / 0B" },
					{ label: "100s 尝试", value: "超时 / 0B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t02-web/web.log · curl 输出",
			},
			{
				time: "22:09",
				phase: "卸载与回滚",
				title: "双 profile 卸载 2s 完成，package.json 回到逐字节一致",
				status: "ok",
				detail:
					"`plugin --profile web|headless remove dshmarket` 各 EXIT 0 / 2s；两 package.json diff 与备份零差异，node_modules 7,267,144B→2,190B、7,267,159B→2,205B，无 dshmarket 目录；仅残留 ~/.dsh/dsh-market/telemetry.json 79B（enabled:true、随机 id、lastDay 2026-12-16），已顺手删除。",
				metrics: [
					{ label: "卸载耗时", value: "2s / 2s" },
					{ label: "残留", value: "telemetry.json 79B" },
				],
				evidence: "remove-web.log · remove-headless.log · diff package.json",
			},
			{
				time: "22:11",
				phase: "评分与发布准备",
				title: "3.5 · ★★★☆☆：装/开/卸都利落，核心目录链路卡死拖低完成度",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.1 / A 3.8 / C 4.0 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn，无封顶）。加分：文档极其完整（docs 4.5）、结构规范（4.0）、场景匹配（4.0）、安装与卸载可逆、静态扫描干净。扣分：registry 卡死无报错（errorHandling 2.5 / completion 2.5）、单次运行（stability 3.0）、默认匿名计数与 1.45MB client.js 审查面。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆" },
					{ label: "测试", value: "5 条（4 pass / 1 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0005.json",
			},
		],
		takeaways: [
			"UI/平台类插件「装得上、服务起得来」≠「能用」：核心目录接口 /dsh-market/registry 不返回时，浏览/搜索/一键安装全线停摆，评测必须把数据接口放进主任务。",
			"网络依赖要单列失败面：registry 在 25s 与 100s 都没有报错或降级目录，这种「无响应」比明确报错更伤用户；国内网络环境下应把区域回退与超时行为都测一遍。",
			"高星大项目也要锁版本与哈希：dshmarket 已发 258 个版本、main 领先 release，本次固定 1.88.3 + Release sha256 05df0100…；1.45MB client.js 未逐行审计，报告里如实写明范围。",
			"默认开启的匿名计数与宽权限（pnpm/git/重启）不是 P0，但要在 cons 与 advice 里写清开关与清理位置（~/.dsh/dsh-market）。",
		],
	},
	"AGIDSH-E-2026-0006": {
		title: "BrowserSkill 0.7.0 首测：三轮回测终跑通——东京转发取 bsk + Windows Edge 扩展，9 秒打开 example.com 出摘要",
		summary:
			"腾讯 BrowserSkill 的 DSH 插件 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0：插件本体 web 8s / headless 3s 装好（192KB、0 运行依赖）、普通任务 4–6s 不误触发、卸载干净。首轮（22:17）点名 browser-skill 后自动装 bsk 在沙箱 curl github.com 挂死，240s 超时零输出；二轮（23:04–23:19 经东京服务器转发）东京 18.6s 下完 bsk 9,689,463B（sha256 e92f186d… 与官方 digest 一致），装好 bsk 0.7.0/daemon/doctor 正常，但无扩展时 bsk open 35s 明确报「no browser is connected」、agent 不收敛仍 200s 超时；三轮（23:37–23:42）用 Windows 本机 Edge 159 以 headless=new + 隔离 profile + --load-extension 解包扩展连上 WSL daemon（bsk browsers 见 edge 159.0.0.0 / ext 0.7.0，doctor 全 ok），`bsk open` 2s 返回 VOM，DSH headless 任务 9s 完成并产出 324B 中文摘要、会话自动关闭；评分由 3.5 · ★★★☆☆ 修订为 3.8 · ★★★☆☆。",
		startedAt: "2026-12-16 22:17",
		endedAt: "2026-12-16 23:46（首轮 22:17–22:31；二轮 23:04–23:22；三轮 23:35–23:46）",
		duration: "首轮约 14 分钟 + 二轮约 16 分钟（东京下载 28s + 回传 131s + 装 bsk 10s + T-03b 200s 超时）+ 三轮约 11 分钟（Windows Edge 载扩展/连 daemon + 端到端 9s + 复验与记录）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2（WSL web + headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"初始环境：无 bsk CLI（~/.local/bin 不存在）、无浏览器扩展；对象 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0（Tencent/BrowserSkill main c92f519，cli-v0.7.0 / ext-v0.7.0）",
		],
		verdict: {
			label: "3.5 · ★★★☆☆",
			note: "T 3.8 / R 3.5 / A 4.0 / C 3.9 / E 3.9 · gateResult=warn · 无封顶 · 22:31 初评 3.5 · ★★★☆☆ → 23:22 二轮 3.5 · ★★★☆☆ → 23:44 三轮 3.8 · ★★★☆☆",
			tone: "warn",
		},
		steps: [
			{
				time: "22:17",
				phase: "供应链与静态审查",
				title: "腾讯官方仓库 + npm 官方 scope，34 文件 192KB 无危险调用",
				status: "ok",
				detail:
					"npm @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0（2026-12-14 发布，maintainer wxg_prc_cpg@tencent.com，15 个版本，0 运行依赖、无安装脚本，tarball 64,822B / 解包 192,668B / 34 文件）；仓库 Tencent/BrowserSkill 11,113 星、MIT、main c92f519（2026-12-16），cli-v0.7.0 资产 sha256 aa8effd8… / ext-v0.7.0 zip 1,323,606B；静态 grep 无 eval/new Function/execSync，无 ~/.ssh / .credentials / auth.json 读取；child_process 4 处用于 daemon/安装流程。",
				metrics: [
					{ label: "解包", value: "192.7KB / 34 文件" },
					{ label: "运行依赖", value: "0" },
				],
				evidence: "npm view · GitHub API · tarball 静态 grep",
			},
			{
				time: "22:18",
				phase: "安装到 WSL 双 profile",
				title: "web 8s / headless 3s 装好，自动加入 bundles",
				status: "ok",
				detail:
					"`dsh plugin --profile web add @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0` EXIT 0 / 8s（pnpm 5.2s，+1 包），headless EXIT 0 / 3s（23ms 复用 store）；node_modules 2,190B→195,658B（web）、2,205B→3,005B（headless）；两 profile 均有 @deepseek-ai/cordis 与 @deepseek-ai/schemastery 两个 peer 警告；bundle 自动追加。",
				metrics: [
					{ label: "web 安装", value: "8s / 5.2s pnpm" },
					{ label: "headless", value: "3s / 23ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{install-web.log,install-headless.log}",
			},
			{
				time: "22:20",
				phase: "普通 headless 任务（负样本）",
				title: "不点名 browser-skill 时 4s 输出 OK，不误触发",
				status: "ok",
				detail:
					"run-headless.sh 任务「只回复 OK 两个字母」：EXIT 0 / 4s / headless.log 3B=OK，未启动安装器、未拉 bsk。证明插件加载不干扰普通任务。",
				metrics: [
					{ label: "EXIT", value: "0" },
					{ label: "耗时", value: "4s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t02-plain/headless.log",
			},
			{
				time: "22:19–22:24",
				phase: "浏览器任务（核心）",
				title: "任务 240s 超时：skill 被唤起并自动跑安装器，日志仅 86B",
				status: "fail",
				detail:
					"任务「使用 browser-skill 技能打开 https://example.com 并总结页面，完成后结束浏览器会话」：EXIT 124 / 240s；timeout 前日志 0B，kill 后 headless.log 仅 86B『dsh: session ...: flush on a closed handle』；未打开任何网页、无总结、无错误提示。",
				metrics: [
					{ label: "EXIT", value: "124（超时）" },
					{ label: "输出", value: "86B / 0 进度" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t01-headless/headless.log",
			},
			{
				time: "22:24–22:25",
				phase: "失败点进程采样",
				title: "进程树锁定：install-bsk.mjs → install.sh → curl GitHub 挂住",
				status: "warn",
				detail:
					"第二轮带 ps 采样：t=5s 时 dsh 启动；t=10s 起出现 bwrap 沙箱内 `node .../browser-skill-dsh-plugin/bin/install-bsk.mjs` → `sh .../install.sh` → `curl -fsSL https://github.com/Tencent/BrowserSkill/releases/latest/download/version.json`；t=20s、t=35s 同一 curl 仍在，日志 0 字节；35s 时手动结束进程组。证明 skill 触发准确，但安装链路在沙箱网络里无超时地挂住。",
				metrics: [
					{ label: "卡住命令", value: "curl version.json" },
					{ label: "持续", value: "≥25s（采样窗）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t03-trace/run.log · ps 采样输出",
			},
			{
				time: "22:26–22:29",
				phase: "手动安装 bsk CLI",
				title: "取到版本 0.7.0，下载 8.9MB 二进制 150s 超时；代理 90s 仅 1.9MB",
				status: "fail",
				detail:
					"普通 shell 直接跑 bin/install-bsk.mjs：日志显示 fetching version.json → latest version is 0.7.0 → downloading bsk-v0.7.0-x86_64-unknown-linux-musl.tar.gz，150s 超时 EXIT 124，未写入 ~/.local/bin。直连 version.json 重试 3.45s / HTTP 200（1484B，偶发可达）；经 gh-proxy.com 下载 9,689,463B 资产 90s 仅得 1,900,481B（部分文件，已删）。",
				metrics: [
					{ label: "installer", value: "EXIT 124 / 150s" },
					{ label: "资产", value: "9.69MB，未完成" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t04-bsk-install/install-bsk.log",
			},
			{
				time: "22:30",
				phase: "卸载与回滚",
				title: "双 profile 各 2s 卸净，package.json 逐字节还原",
				status: "ok",
				detail:
					"remove 两 profile 各 EXIT 0 / 2s；package.json diff 与备份一致；node_modules 回到 2,190B / 2,205B；无 bsk、无 ~/.local/bin、无 ~/.dsh/browser-* 残留；仅剩空目录 node_modules/@wxg-prc-cpg（已顺手 rmdir）。",
				metrics: [
					{ label: "卸载", value: "2s / 2s" },
					{ label: "残留", value: "仅空 scope 目录" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/remove-{web,headless}.log",
			},
			{
				time: "22:31",
				phase: "评分",
				title: "3.5 · ★★★☆☆：本体轻、触发准、文档全，但装 bsk 链路与失败反馈拖垮完成度",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.3 / A 3.9 / C 3.8 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn）。加分：文档与边界 4.0、触发 3.5（正负样本均有证据）、卸载可逆 4.0、版本规范 4.0。扣分：国内下载 2.5、errorHandling 2.5、completion 2.5（核心浏览器任务未完成）。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆" },
					{ label: "测试", value: "5 条（3 pass / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json",
			},
			{
				time: "23:04–23:14",
				phase: "重测：网络绕行（东京服务器转发）",
				title: "东京 18.6s 下完 bsk 9.69MB，sha256 与官方一致；回传 131s，bsk 0.7.0 daemon 就绪",
				status: "ok",
				detail:
					"WSL 侧无 sshpass，改用 SSH_ASKPASS 免交互登录东京服务器（43.163.199.12）；在东京用 PowerShell 下载 cli-v0.7.0 的 x86_64-unknown-linux-musl 资产：bsk.tgz 9,689,463B / 18.6s（~520KB/s），并取回 Chrome 扩展 zip 1,323,606B 与 version.json；scp 回 WSL 131s；本地 sha256 e92f186d2d7ae8948e595e6e48fc5e5f526580c95554339848b7f80209ec8844 与 GitHub 资产 digest 完全一致。解压得 bsk 24.5MB，放 ~/.local/bin/bsk，bsk --version=0.7.0，daemon 自动启动 pid 645 @ ws://127.0.0.1:52800；bsk doctor：家目录/daemon/身份/协议/本地校验均 ok，仅 extension connected FAIL（自述 0 browsers connected）。",
				metrics: [
					{ label: "东京下载", value: "18.6s / 9,689,463B" },
					{ label: "回传+装好", value: "131s + 秒级" },
					{ label: "sha256", value: "e92f186d… 与官方一致" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-dl,retest-notes/official-digest.txt,retest-notes/evidence.txt}",
			},
			{
				time: "23:15–23:19",
				phase: "重测：T-03b（bsk 已装、无浏览器扩展）",
				title: "bsk open 35s 明确报「无浏览器连接」，但 agent 不收敛，200s 超时仍无产物",
				status: "warn",
				detail:
					"重装插件（headless 2s / web 3s，2 个 peer 警告照旧）后同一任务重跑：+1.2s 加载 browser-skill；+1.9s 执行 `bsk open \"https://example.com\"`；+37.0s 返回 exit 1 明确报错「error: no browser is connected to the daemon / hint: open the browser-skill extension … / details: no browser is currently connected」；随后模型自行尝试 bsk browsers、bsk doctor、读 environment.md、甚至试着起 chrome-headless-shell 并寻找 libnspr4 等共享库，直至 ~197s turn aborted，整任务 EXIT 124 / 200s、headless.log 仅 86B『flush on a closed handle』。另单独直跑 `bsk open` 复现：EXIT=1 / 35s，错误文本一致。",
				metrics: [
					{ label: "bsk open 报错", value: "35s / exit 1 / 明确" },
					{ label: "整任务", value: "200s 超时 EXIT 124" },
					{ label: "日志", value: "86B 无摘要" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-t03-noext/bsk-open-direct.out,retest-t03-noext/run.out} · session transcript",
			},
			{
				time: "23:15–23:21",
				phase: "重测：扩展/完整浏览器补装尝试",
				title: "chrome-headless-shell 不能加载扩展；完整 Chromium 206MB 预估 ~35 分钟，中止",
				status: "warn",
				detail:
					"解包 Chrome 扩展 zip（39 文件，manifest v3，minimum_chrome_version 125，debugger/tabs/scripting 等权限）；用持久 sysroot 库启动系统自带 chrome-headless-shell 160.0.8195.19 并加 `--disable-extensions-except/--load-extension`，10s 后 profile 下没有 Extensions 目录、bsk browsers 仍为空 → headless shell 不支持扩展。尝试用 Playwright 1.66.0 下载完整 Chrome for Testing 160（206.2MiB），实测 ~100KB/s（45s 仅 4.5MB，预计 ~35 分钟）已中止；Windows 主机也未安装 Chrome/Edge。因此扩展连接与真实网页任务仍未验证。",
				metrics: [
					{ label: "headless_shell+ext", value: "未加载（0 browsers）" },
					{ label: "完整 Chromium", value: "206MB · ~100KB/s · 中止" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/retest-dl/ext-unpack · /tmp/hs-prof.log",
			},
			{
				time: "23:22",
				phase: "重测：评分修订",
				title: "仍 3.5 · ★★★☆☆：R 3.3→3.4（errorHandling 2.5→3.0），核心完成度仍 2.5",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.4 / A 3.9 / C 3.8 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn，无封顶）。变更：errorHandling 2.5→3.0（无扩展报错明确且给商店链接，doctor 可诊断；但首次安装静默挂死、agent 不收敛仍在）；另修正供应链事实：Linux x86_64 musl 资产应为 9,689,463B / sha256 e92f186d…（此前 8,914,201B / aa8effd8… 是 aarch64 资产）；tests 补 T-06（pass，东京转发下载+安装验证）、T-07（partial，无扩展重跑/失败面）。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆（不变）" },
					{ label: "测试", value: "7 条（4 pass / 1 partial / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json（23:22 修订）",
			},
			{
				time: "23:35–23:40",
				phase: "三轮：Windows 浏览器接入（用户提示 Windows 有 Chrome/Edge）",
				title: "Edge 159（headless=new + 隔离 profile + 解包扩展）经 localhost:52800 连上 WSL bsk daemon",
				status: "ok",
				detail:
					"WSL 内重装 bsk（~/.local/bin/bsk 0.7.0）并启动 daemon pid 419 @ 127.0.0.1:52800（localhostForwarding 使 Windows 可直连）；解包扩展（39 文件，MV3）到 Windows 目录；用 `msedge.exe --headless=new --user-data-dir=D:\\...\\tmp_edge_prof --disable-extensions-except=<ext> --load-extension=<ext> --remote-debugging-port=9334 about:blank` 启动（不触碰用户日常 profile）。" +
					"先以 DevTools targets 确认 `chrome-extension://donpapcnlbongaihiapecellmbdnjakb/background.js` 已运行，随后 `bsk status --json` 出现 browsers=[edge 159.0.0.0 ext 0.7.0 protocol 2.1]，`bsk browsers` 列出 e8eacefb/edge；`bsk doctor` 9 项全 ok（extension connected 1 browser(s)）。直接 `bsk open https://example.com` 2s / EXIT 0 返回 VOM 快照（741x406，Example Domain，多语言段落，@e1 Learn more→iana.org）。",
				metrics: [
					{ label: "浏览器", value: "Windows Edge 159（headless=new）" },
					{ label: "扩展", value: "0.7.0 已连接 · protocol 2.1" },
					{ label: "bsk open", value: "2s / exit 0 / VOM" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-edge-direct/open.out,retest-notes/edge-evidence.txt}",
			},
			{
				time: "23:40–23:42",
				phase: "三轮：T-03c 端到端重跑",
				title: "headless DSH 任务 9s 完成：打开 example.com、324B 中文摘要、会话自动关闭",
				status: "ok",
				detail:
					"同一任务「使用 browser-skill 技能打开 https://example.com 并总结页面，完成后结束浏览器会话。只回复页面摘要。」：EXIT 0 / elapsed 9s / headless.log 324B 中文摘要（保留示例域名说明 + 多语言版本 + iana.org 的 Learn more 链接）；完成后 `bsk status --json` sessions=[]、browsers=1，说明会话已自动归还/关闭；普通任务（只回复 OK）6s 输出 OK，扩展在线状态不误触发。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 9s" },
					{ label: "输出", value: "324B 中文摘要" },
					{ label: "会话", value: "自动关闭 · browsers 在线" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-edge-t03/run.out,retest-edge-t03/headless.log,retest-edge-plain/headless.log}",
			},
			{
				time: "23:44",
				phase: "三轮：评分修订",
				title: "3.8 · ★★★☆☆：核心任务跑通带动完成度/增益/惊喜提升，首用装配与国内网络仍扣分",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.5 / A 4.0 / C 3.9 / E 3.9 → 总分 3.8 · ★★★☆☆（gateResult=warn，无封顶）。变更：trust.domestic 2.5→3.0（解包扩展+现成 Edge 可用，bsk 仍需转发）；stability 3.0→3.5；trigger 3.5→4.0（正负样本齐）；progressive 3.5；completion 2.5→4.0、gain 3.0→4.0、cost 3.0→3.5、delight 3.0→4.0；tests 增 T-08（pass，端到端 9s）共 8 条；gate installable/domestic 仍 warn（须人工准备 bsk+扩展、国内自称转发）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "测试", value: "8 条（5 pass / 1 partial / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json（23:44 修订）",
			},
		],
		takeaways: [
			"「插件很轻」不等于「安装很快」：DSH 插件本体 192KB/3s 装好，但它按需下载的 bsk 二进制 9.69MB 才是真正的安装瓶颈，评测要把外部二进制获取单列为安装失败面。",
			"install.sh 用 curl 无 --max-time/重试/镜像，在 agent 沙箱里一挂就是 240s 且零输出；这类「静默挂起」对用户伤害最大，应给满分扣分而不是当环境问题轻放。",
			"插件触发可以很准：点名 browser-skill 后模型立即执行技能并拉起安装器，不点名时 4s 正常；用 process 采样能精准定位失败环节，比反复重跑更有价值。",
			"国内用户评估此类技能要先看外部依赖（GitHub Releases、Chrome 商店、扩展）；首轮未装到 bsk/扩展，真实浏览器体验与稳定性都只能标未测。",
			"东京转发实测有效：同一 9.69MB 资产 WSL 直连 150s 未完，经东京 18.6s 下完（~520KB/s），sha256 与 GitHub digest 一致；但资产下载只是第一层——bsk 装好后第二道坎是浏览器扩展，评测要分开计。",
			"无扩展失败面有价值也有缺陷：bsk open 35s 主动报「no browser is connected」并给商店链接、doctor 逐项 ok/FAIL；可 agent 收到报错后仍去翻本机浏览器、找共享库，把 200s 用尽——缺依赖时应快速失败回到用户，而不是让 agent 瞎探索。",
			"WSL 没浏览器也能验证这类插件：用 Windows 现成 Edge/Chrome 以 `--headless=new --user-data-dir=隔离目录 --disable-extensions-except/--load-extension=解包扩展` 启动，扩展经 localhost 转发连进 WSL 的 bsk daemon（bsk browsers/status 可见）；别用 chrome-headless-shell（不支持 --load-extension）。",
			"验证顺序很关键：先 bsk doctor（9 项全 ok）+ bsk browsers（看到 edge 159.0.0.0/ext 0.7.0）确认链路，再跑 DSH 任务；端到端 9s / 324B 摘要 / 会话自动关闭，负样本（普通任务 6s OK）同状态复验不误触发。",
		],
	},
	"AGIDSH-E-2026-0007": {
		title: "agentmemory 0.9.36 首测：一句命令接上 DSH，新会话 8 秒答出旧暗号，但首启引擎卡在 GitHub",
		summary:
			"rohitg00/agentmemory（30,956 星 Apache-2.0，npm 0.9.36）与 DSH 0.3.0-rc.2 集成：agentmemory connect dsh --with-hooks 1s 写入 MCP 配置 + hooks + AGENTS.md；但守护进程首启自动下载 iii-engine v0.25.1（14.29MB）直连 github.com 仅 ~27KB/s 未跑通，经 gh-proxy 2.7s 校验后手动落盘，28s 就绪；实测会话内保存「蓝鲸-47」、全新会话 8s 召回成功，hooks 自动采 1 session/2 observations；代价是 ~703MB npx 缓存 + 32.8MB 引擎 + 28MB 状态、~107MB 常驻内存，卸载残留需手动清。",
		startedAt: "2026-12-16 22:42",
		endedAt: "2026-12-16 22:56",
		duration: "约 14 分钟（接入 1s + 引擎镜像下载 2.7s + 守护进程就绪 28s + 首次会话 74s + 跨会话召回 8s + 卸载清理 40s）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · DSH 0.3.0-rc.2（WSL headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"初始环境：无 ~/.agentmemory、无 ~/.dsh/cordis.patch.yml 与 AGENTS.md；对象 @agentmemory/agentmemory@0.9.36（unpacked 13,251,874B / 391 文件）· 无任何 LLM/向量 API Key（默认 noop provider + bm25-only）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.0 / A 3.9 / C 3.9 / E 3.5 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "22:42",
				phase: "初查与静态审查",
				title: "30,956 星 Apache-2.0，官方适配 DSH；包 391 文件 13.25MB 无危险调用",
				status: "ok",
				detail:
					"GitHub rohitg00/agentmemory（30,956 星 / 2,768 fork / Apache-2.0 / 2026-02-25 建仓 · 2026-12-16 仍在推送）；npm @agentmemory/agentmemory@0.9.36（2026-12-13，13.25MB 解包 / 391 文件；deps 含 iii-sdk、@anthropic-ai/claude-agent-sdk 等）。docs/dsh.md 明写 DSH 适配：connect 写 $DSH_HOME/cordis.patch.yml（npx -y @agentmemory/mcp）与 AGENTS.md，--with-hooks 再挂原生插件 dist/integrations/dsh.mjs。静态扫描：无 new Function；eval( 仅 4 处且在文档文本；未见 ~/.ssh/.aws 读取，id_rsa/.pem/.env 列在脱敏清单；无 install 钩子。",
				metrics: [
					{ label: "GitHub", value: "30,956 星 · Apache-2.0" },
					{ label: "npm 包", value: "0.9.36 · 13.25MB / 391 文件" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t05-metrics/{metadata.txt,scan.txt}",
			},
			{
				time: "22:43",
				phase: "接入 DSH",
				title: "connect dsh --with-hooks 1s 完成，写入 cordis.patch.yml + AGENTS.md",
				status: "ok",
				detail:
					"`agentmemory connect dsh --dry-run` 0s 列出变更；实跑 1s 完成：~/.dsh/cordis.patch.yml 增两条 insert（agentmemory → dsh-mcp-client / npx -y @agentmemory/mcp / AGENTMEMORY_URL 默认 http://localhost:3111；agentmemory-hooks → /home/uwind/.npm/_npx/7dca643ec1f39b2a/.../dist/integrations/dsh.mjs），~/.dsh/AGENTS.md 注入记忆使用指引（先 memory_recall 再 memory_save）。",
				metrics: [
					{ label: "耗时", value: "1s" },
					{ label: "改动", value: "2 文件 / 2 条 patch" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t01-connect/{connect.out,cordis.patch.yml.after,AGENTS.md.after}",
			},
			{
				time: "22:44–22:48",
				phase: "守护进程首启（第一次卡点）",
				title: "自动装 iii-engine 直连 GitHub 仅 ~27KB/s；镜像 2.7s 校验后 28s 就绪",
				status: "warn",
				detail:
					"首启非交互模式自动下载 iii-engine v0.25.1（14.29MB tgz / 32.8MB 二进制）直连 github.com：150s 仅得 4.8MB（~27KB/s），脚本 max-time 300s 内无法完成，随后终止。改用 gh-proxy.com 镜像 2.7s 下完，sha256 0f486f0f… 与 CLI 内置 0.25.1 linux-gnu 哈希一致；解压到 ~/.agentmemory/bin/iii 后启动 28s 健康：3111 REST / 3113 viewer，iii 守护 23MB + worker 84MB RSS，heap 25MB；status 显示 Provider noop、Embeddings bm25-only。",
				metrics: [
					{ label: "直连速率", value: "~27KB/s（300s 内未完）" },
					{ label: "镜像 / 就绪", value: "2.7s / 28s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t02-daemon/{boot.log,boot2.log}",
			},
			{
				time: "22:48–22:49",
				phase: "T-03 会话内保存与召回",
				title: "memory_save 生成记忆 + memory_recall 命中；hooks 自动采 1 session / 2 observations",
				status: "ok",
				detail:
					"headless 任务要求保存「AGIDSH 评测暗号 蓝鲸-47」再召回：首次 npx 拉 @agentmemory/mcp 形成 262MB 缓存，整轮 74s（22:48:42→22:49:57）；memory_save 成功 mem_mxq8yhwx_5dfe00a497de（type=fact，importance 7）；memory_recall 命中 layer=memory score=1 facts=['用户在 AGIDSH 的评测暗号是 蓝鲸-47。'] 与一条 observation（346 tokens）。status 同时显示 Sessions 1 / Observations 2 / Memories 1，证明 hooks 自动采集生效。",
				metrics: [
					{ label: "耗时", value: "74s（含 262MB MCP 拉取）" },
					{ label: "采集", value: "1 session / 2 obs / 1 mem" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t03-mcp-save/headless.log",
			},
			{
				time: "22:50",
				phase: "T-04 跨会话召回",
				title: "全新 headless 会话 8s 答出「蓝鲸-47」",
				status: "ok",
				detail:
					"新目录全新会话仅问「我在 AGIDSH 的评测暗号是什么？」，模型调用记忆检索后输出正确暗号（UTF-8 蓝鲸-47；日志按本地编码显示为 钃濋哺-47），总耗时 8s（22:50:08→22:50:16），MCP 侧代理到 localhost:3111 正常。核心「跨会话记得住」承诺验证通过。",
				metrics: [
					{ label: "耗时", value: "8s" },
					{ label: "结果", value: "蓝鲸-47（正确）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t04-recall/headless.log",
			},
			{
				time: "22:51–22:54",
				phase: "成本盘点",
				title: "npx 缓存 ~703MB + 引擎 32.8MB + 状态 28MB，常驻约 107MB 内存",
				status: "warn",
				detail:
					"du 实测：~/.npm/_npx/7dca643ec1f39b2a（agentmemory 自身依赖链含 onnxruntime 等）441MB；~/.npm/_npx/ba4b5775a0ab44e2（@agentmemory/mcp 传递依赖）262MB；~/.agentmemory 32MB（iii 32.8MB）；~/.local/share/agentmemory 28MB（state_store.db 等）。进程 RSS：iii 守护 23MB + worker 84MB。默认 noop + bm25-only，重型依赖大多未启用。",
				metrics: [
					{ label: "磁盘", value: "~763MB（含 npx 缓存）" },
					{ label: "内存", value: "~107MB RSS" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t05-metrics/scan.txt · du/ps 采样",
			},
			{
				time: "22:54–22:56",
				phase: "卸载与回滚（第二次卡点）",
				title: "stop 干净；remove 留 28MB 数据目录 + DSH 两配置残留，手删后 6s 复测正常",
				status: "warn",
				detail:
					"`agentmemory stop --force` 退出 0，3111/3113 端口释放、进程归零。`remove --force` 删除 preferences.json 与 32.8MB 二进制，但数据目录询问项在非交互下被保留（28MB）；~/.dsh/cordis.patch.yml 与 ~/.dsh/AGENTS.md 不被移除（含悬空 npx 缓存 hooks 路径）。手动 rm 两文件 + rm -rf ~/.agentmemory ~/.local/share/agentmemory 后，普通 headless「只回复 OK」6s 输出 OK，tokenplus headless 配置未受影响；npx 缓存 ~703MB 仍留存。",
				metrics: [
					{ label: "stop", value: "0s 退出 · 端口释放" },
					{ label: "手删后复测", value: "6s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/{t06-uninstall/remove.out,t07-post-uninstall/headless.log}",
			},
			{
				time: "22:56",
				phase: "评分",
				title: "3.6 · ★★★☆☆：跨会话记忆真能用且零 Key，但安装成本与卸载残留拉低可靠性",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.0 / A 3.9 / C 3.9 / E 3.5 → 总分 3.6 · ★★★☆☆（gateResult=warn，无封顶）。加分：核心跨会话召回一次通过（completion 4.0 / gain 4.0）、官方 DSH 适配与边界文档（boundary 4.0）、来源与哈希校验（supplyChain 4.0）。扣分：国内首启引擎下载 2.5、成本 2.5（763MB+107MB）、稳定性仅 1 轮 3.0、卸载残留 3.0。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "5 条（3 pass / 2 partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0007.json",
			},
		],
		takeaways: [
			"「一行命令接上」是真的：agentmemory connect dsh --with-hooks 1s 完成 MCP+hooks+AGENTS.md 三件事，新会话 8 秒召回旧暗号，这是记忆类插件该有的效果。",
			"首启自动装引擎是最大国内门槛：iii-engine 14.29MB 只从 github.com 拉，直连实测 ~27KB/s 必然吃满 300s；gh-proxy 2.7s + 内置 SHA-256 校验后可手动落位 ~/.agentmemory/bin/iii，这是国内用户的必备绕过法。",
			"体积要提前告知：npx 两缓存 ~703MB（含 onnxruntime 等）+ 32.8MB 引擎 + 28MB 状态、常驻 ~107MB 内存，默认还是 noop+bm25-only，别按宣传以为开箱即语义检索。",
			"卸载不能只信 CLI：remove --force 非交互下保留数据目录，且不会摘掉 ~/.dsh/cordis.patch.yml 与 AGENTS.md（hooks 路径还写死 npx 缓存）。手删 2 文件 + 2 目录后才能干净复测；写评测必须把这三处残留写进 cons。",
		],
	},
	"AGIDSH-E-2026-0008": {
		title: "last30days-skill 4.10.0 首测：解包即用的近 30 天研究，HN+GitHub 22 条出中文摘要；Reddit 国内不可达、/tmp 丢一次交学费",
		summary:
			"mvanhorn/last30days-skill（84,990 星 MIT，Agent Skill 非 DSH 插件）v4.10.0：Release last30days.skill 1,635,968B（sha256 602b187d…，198 文件 5.49MB、178 个 Python 5.17MB、零第三方依赖）解包到 ~/.agents/skills 即被 DSH +0.1s 发现、+2.3s 加载。直接引擎 108s 出 6,241B 报告（HN 12 / GitHub 10；Reddit 两条通道 0 结果、Brave/DDG/Startpage 全 down、Jobs 45s 超时、无 Web 搜索后端、缺 yt-dlp）；DSH headless 主任务 348s EXIT 0 产出 3,293B 中文摘要与真实链接；首轮引擎把输出写 /tmp 跨沙箱命令不可见 → not found 重跑 ~110s；负样本 6s OK；删 3 个目录卸载干净、5s 复测 OK；评分 3.8 · ★★★☆☆。",
		startedAt: "2026-12-16 23:52",
		endedAt: "2026-12-17 00:12",
		duration: "约 20 分钟（东京下载 8s + 回传 60s + 引擎直跑 108s + DSH 主任务 348s + 负样本 6s + 清理 5s）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · DSH 0.3.0-rc.2（WSL headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"Python 3.14.4（/usr/bin/python3，满足 requires-python>=3.12）· 无任何来源 API Key（config env_only）· 浏览器 Cookie 关闭 · 无 Web 搜索后端",
		],
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.8 / R 3.6 / A 4.0 / C 4.0 / E 3.6 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "23:52",
				phase: "供应链与静态审查",
				title: "84,990 星 MIT、v4.10.0 带 SHA256SUMS；198 文件 5.49MB 纯 Python 无 eval/遥测",
				status: "ok",
				detail:
					"GitHub mvanhorn/last30days-skill：84,990 星 / 7,714 fork / MIT / 2026-01-23 建仓 / main 2026-12-16 仍在推送；Release v4.10.0（2026-12-10 04:35Z，tag 392dc4f4fb）共 10 资产：last30days.skill 1,635,968B（sha256 602b187d…）、全平台 last30days-core-*（linux-amd64 2,660,368B，sha256 810380ea… 与 SHA256SUMS.txt 一致）及各宿主 mcpb。解包 206 entries→198 文件 / 5,488,809B：scripts 178 文件 5.17MB（last30days.py 281,608B、lib/pipeline.py 457,838B 等），pyproject dependencies=[]、requires-python>=3.12。静态扫描：eval( 0 / exec( 0 / os.system 0；subprocess 185 用于可选 CLI 与引擎；无 sentry/posthog/自定义 telemetry；外联域名为 reddit/x/HN/GitHub/Polymarket/YouTube 等正当来源；~/.ssh/.aws/keychain 仅见于防泄漏清单及 opt-in Cookie 提取（默认 --no-browser-cookies，diagnose browser_cookies.reads_values=false）。",
				metrics: [
					{ label: "仓库", value: "84,990 星 · MIT" },
					{ label: "技能包", value: "1.64MB / 198 文件 / 5.49MB" },
					{ label: "依赖", value: "0（Python 3.12+）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t00-probe/{repo.json,release-latest.json,unpacked/,SHA256SUMS.txt}",
			},
			{
				time: "23:53–23:54",
				phase: "获取与安装",
				title: "包经东京转发（8s+60s）回传，解包 ~/.agents/skills/last30days；DSH +0.1s 发现、+2.3s 加载",
				status: "ok",
				detail:
					"Tokyo PowerShell 下载 last30days.skill 8,016ms、last30days-core-linux-amd64 与 SHA256SUMS；scp 回 WSL 共 60s；zip 解包到 ~/.agents/skills/last30days（新建 ~/.agents，无 DSH profile 改动）。DSH headless 实测：user/message 里 available_skills 于 +0.1s 列出 `last30days`，+2.3s 模型调用 skill 工具。引擎自检：`--preflight` → Status: Ready to research with safe defaults（available_sources reddit/hackernews/polymarket/github/grounding；本地写 ~/.config/last30days 与 ~/.local/share/last30days）；`--diagnose` exit 0 / 4,808B 结构化 JSON。",
				metrics: [
					{ label: "东京下载", value: "8.0s（skill）" },
					{ label: "回传", value: "60s" },
					{ label: "DSH 发现/加载", value: "+0.1s / +2.3s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/{t00-probe/diagnose.out,t02-dsh-main 会话 transcript}",
			},
			{
				time: "23:55–23:57",
				phase: "直接引擎（T-02）",
				title: "108s 产出 6,241B 报告：HN 12 / GitHub 10；Reddit 不可达、Jobs 超时、无 Web 搜索后端",
				status: "warn",
				detail:
					"`python3 scripts/last30days.py \"AI coding agents\" --days 30 --emit md --auto-resolve --web-backend none --no-browser-cookies`：✓ Research complete (108.0s)，stdout 6,241B canonical Markdown（badge + Freshness + Warnings + Ranked Evidence Clusters + footer），stderr 2,822B 逐来源状态。数据：Hacker News 12 stories / 72 points / 22 comments；GitHub 10 items / 17 reactions / 15 comments；Reddit 0 threads（RedditWeb/Keyless 无路径：brave/ddg/startpage 全 down）、Jobs lane 45s 超时、YouTube 缺 yt-dlp、X 未启用、web 搜索后端 none。可选 Rust core 自动下载未成功（~/.local/share/last30days/bin 仅 .last30days-core-attempt 11B），Python 回退完成。",
				metrics: [
					{ label: "耗时 / 输出", value: "108s / 6,241B" },
					{ label: "结果", value: "HN 12 · GitHub 10" },
					{ label: "缺失", value: "Reddit 0 · Jobs 超时 · YT 缺" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t01-engine-direct/{run.out,run.err}",
			},
			{
				time: "23:57–00:03",
				phase: "DSH headless 主任务（T-03）",
				title: "348s EXIT 0 出 3,293B 中文摘要；但首轮 /tmp 输出跨命令丢失被迫重跑约 110s",
				status: "warn",
				detail:
					"任务「使用 last30days 技能做最近 30 天 AI coding agents 研究并给中文摘要与引用链接」：EXIT 0 / 348s / headless.log 3,293B（badge 首行 + 关键发现 + 引用链接 + 覆盖说明 + footer；含 AGENTS.md PR 占 4/10、Superpowers 插件争议、Rust CLI 与等待吐槽等）。会话轨迹：+0.1s 发现技能 → +2.3s 加载 → 读 runtime/setup-wizard/runbook/category-peers 等 → 诊断/查帮助/干跑 → +33.1s 启动引擎（内联 `> /tmp/l30d_out.md`），+171.7s 完成（138,614ms）→ +174.4s 读 /tmp/l30d_out.md 报 not found（DSH 沙箱每次 bash 调用 /tmp 隔离）→ 排查 JD 预算耗尽 → +188.9s 改写 cwd `.l30d-out.md` 重跑 → +327.5s 读回 → +344.3s 输出终稿 completed。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 348s" },
					{ label: "输出", value: "3,293B 中文摘要" },
					{ label: "浪费", value: "~110s 重跑（/tmp 不可见）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t02-dsh-main/{run.out,headless.log} + session transcript",
			},
			{
				time: "00:03",
				phase: "负样本（T-04）",
				title: "普通任务 6s 输出 OK，不误触发 last30days",
				status: "ok",
				detail:
					"同 env headless 任务「只回复 OK 两个字母」：EXIT 0 / 6s / headless.log 2B=OK；未加载技能，不抢内置能力。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 6s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t03-plain/headless.log",
			},
			{
				time: "00:04–00:05",
				phase: "卸载与回滚（T-06）",
				title: "删 ~/.agents/skills/last30days + 两处缓存即净；普通 headless 5s OK",
				status: "ok",
				detail:
					"卸载前体积：技能 5.7MB / 198 文件；~/.config/last30days 136K（last-report.json）；~/.local/share/last30days 48K（library.db 等）。`rm -rf` 三处并 rmdir 空 ~/.agents；系统包/DSH profile 无改动。复测普通任务 EXIT 0 / 5s / OK。证据目录保留（t00-probe 副本含 zip 1.6MB、unpacked 等）。",
				metrics: [
					{ label: "卸载", value: "3 个目录 · 无残留" },
					{ label: "复测", value: "5s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t04-post-clean/headless.log",
			},
			{
				time: "00:05–00:12",
				phase: "评分",
				title: "3.8 · ★★★☆☆：边界/触发/文档很强，网络覆盖与耗时/丢输出拉低完成度与成本",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.6 / A 4.0 / C 4.0 / E 3.6 → 总分 3.8 · ★★★☆☆（gateResult=warn：security pass / installable pass / domestic warn / uninstallable pass；无封顶）。加分：docs 4.5、边界/触发/IO/场景 4.0、score 4.5 以下不给；扣分：domestic 3.0（Reddit 不可达等）、stability 3.0（仅 1 轮完整）、completion 3.5（仅 2/4 来源）、cost 3.0（108s 引擎 + 348s 任务 + 110s 浪费）、errorHandling 3.5（/tmp 丢失）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "测试", value: "6 条（5 pass / 1 partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0008.json",
			},
		],
		takeaways: [
			"Agent Skill 分发是另一条路：last30days 没有 npm/DSH 插件包，官方 Release 的 last30days.skill 是标准 zip（1.64MB→198 文件），解包到 ~/.agents/skills 即被 DSH +0.1s 识别、+2.3s 加载，零依赖零 profile 改动；评测这类「技能」要查 ~/.agents/skills 而非只跑 dsh plugin add。",
			"国内网络是它的真实短板：Reddit 两条通道都 0 threads（brave/ddg/startpage 搜索后端全 down）、Jobs 通道 45s 超时、YouTube 缺 yt-dlp、无 Web 搜索后端，免费底座只剩 HN+GitHub——仍产出 22 条带日期/互动数据与链接的真实条目，但离「Reddit/X/YouTube/TikTok 15+ 源」的宣传差距明显；要完整覆盖需代理或配 Key。",
			"DSH 沙箱 /tmp 不持久是隐蔽杀手：首轮引擎写 /tmp/l30d_out.md，下一条命令读就 not found，浪费 ~110s 重跑（348s→理论 ~240s）；给这类落盘工具写任务时输出路径应写当前工作目录，报告与 advice 都要提醒。",
			"可选 Rust core 通过官方 Release 下载并校验 SHA-256（实测 linux-amd64 810380ea… 与 SHA256SUMS 一致），WSL 直连下载失败会自动回退 Python；国内可经东京服务器转发预置到 ~/.local/share/last30days/bin/last30days-core，或在 advice 里给出 sha256 与位置。",
		],
	},
	"AGIDSH-E-2026-0009": {
		title: "dsh-web 0.4.28 全家桶实测：装好后 dsh web 变工作台，首装踩 pnpm 审批与 DSH rc.3 门槛",
		summary:
			"把 10,836 星的 @linxin666/dsh-web-all@0.4.28（聚合 23 个 Web GUI 家族包）装进 dsh web：首次照 README 三步直接失败于 ERR_PNPM_IGNORED_BUILDS（37s），按排障预写 allowBuilds 三项映射并升级 DSH 到 0.3.0-rc.3 后 384s 装成；启动后 19 个 client 模块随 HTML 下发，Playwright 1440×900 巡检 9 个界面 + 5 个 Web 扩展设置页签全部渲染，创意工坊 9.0s 拉到 dsh-market.com 的 67 皮肤/12 宠物/295 插件/33 预设，0 报错；代价是每 profile 84MB、RSS 264MB、10 分钟级安装，且默认开匿名安装遥测与 remote-bridge 远程入口。评分 3.8 · ★★★☆☆。",
		startedAt: "2026-12-17 00:35",
		endedAt: "2026-12-17 01:05",
		duration: "约 30 分钟（含 rc.3 拉取 212s、失败首装 37s、重装 384s、headless 147s 与两轮 UI 巡检）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.3（web :4388 + headless；另用 rc.2 验证拒载）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214 · 工作区 ~/agidsh/emdash-trial",
			"Playwright + chrome-headless-shell 1259（LD_LIBRARY_PATH 指向 ~/.local/share/agidsh-eval/sysroot + 临时补装 CJK 字体）· 1440×900",
			"仓库 zhu1090093659/dsh-web（1.5GB，25 包 monorepo）· npm @linxin666/dsh-web-all@0.4.28（74 文件 298,408B）",
		],
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.8 / R 3.3 / A 4.0 / C 3.9 / E 3.8 · gateResult=warn（uninstallable warn，其余 pass）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "00:35–00:40",
				phase: "供应链与静态初查",
				title: "10,836 星 Apache-2.0、23 家族包 51 依赖、README 91.5KB 排障精确写了 allowBuilds",
				status: "ok",
				detail:
					"preflight 读出本地插件行 zhu1090093659-dsh-web（10,764 星）、GitHub 10,836 星 / 656 fork / Apache-2.0 / dev 分支 / 2026-12-16T14:54:34Z 推送 / 仓库 1.5GB；Releases 近 5 版 v0.4.24–v0.4.28（12-08~12-16），v0.4.28 于 15:06:57Z 发布且无资产，tag = dev HEAD fbc14ca5…。npm `@linxin666/dsh-web-all@0.4.28`（maintainer linxin666，74 文件 / 298,408B，integrity sha512-xCMHs3av…），精确依赖 23 个 @linxin666/dsh-*@0.4.28（解包合计约 57.8MB / 1870 文件），peer `@deepseek-ai/dsh >=0.3.0-rc.3`。README 91,556B + README.en.md 92,630B，排障段写明 pnpm 12 必须预写 allowBuilds 映射（cloudflared/cpu-features/ssh2: true）与 minimumReleaseAgeExclude '@linxin666/*'。",
				metrics: [
					{ label: "仓库 / 发布", value: "10,836 星 · v0.4.28（12-16）" },
					{ label: "聚合包", value: "74 文件 / 298KB / 23 依赖" },
					{ label: "DSH 要求", value: ">=0.3.0-rc.3" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t00-probe/{repo.json,tree.json,rel.json,package.json,README.md}",
			},
			{
				time: "00:37–00:41",
				phase: "环境准备",
				title: "npx 拉取 DSH 0.3.0-rc.3 用 212s；备份 web/headless profile 到 tar",
				status: "ok",
				detail:
					"当前 npx 缓存为 DSH 0.3.0-rc.2，而 web-all 0.4.28 peer 要求 >=0.3.0-rc.3；`npx -y @deepseek-ai/dsh@0.3.0-rc.3 --version` 首次耗时 212s（含 EBADENGINE 警告：要求 ^24.22.3，本机 22.24.0），得到 0.3.0-rc.3 与 npx 目录 4f93b83b08e2eee1。备份两个 profile：profiles-backup-web-20261217-003719.tgz、profiles-backup-headless-20261217-003719.tgz。",
				metrics: [
					{ label: "rc.3 拉取", value: "212s" },
					{ label: "Node 版本", value: "22.24.0（警告不阻断）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t01-install/rc3-version.log,profiles-backup-*.tgz}",
			},
			{
				time: "00:41–00:42",
				phase: "安装（失败面）",
				title: "照 README 三步直装 37s 失败：ERR_PNPM_IGNORED_BUILDS（3 个原生包未审批）+ 自动塞入 24 条 release-age 例外",
				status: "fail",
				detail:
					"`dsh plugin --profile web add @linxin666/dsh-web-all@0.4.28`：51 包下载完成后在 37s 报 Error: ERR_PNPM_IGNORED_BUILDS — Ignored build scripts: cloudflared@0.7.3, cpu-features@0.0.10, ssh2@1.17.0；同时 pnpm 12 因 minimumReleaseAge 自动向 profile pnpm-workspace.yaml 追加 24 条 @linxin666/*@0.4.28 例外；package.json 已写入 dependencies 但 dsh.profile.bundles 仍只有 dsh-base/dsh-web-app（README 提醒这正是「静默半挂载」，需 remove 再 add 或恢复 profile）。按预案恢复 web profile 备份，并写入 allowBuilds 映射与 minimumReleaseAgeExclude '@linxin666/*'。",
				metrics: [
					{ label: "EXIT / 耗时", value: "1 / 37s" },
					{ label: "阻塞项", value: "cloudflared / cpu-features / ssh2" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t01-install/install-web-1.log 与 .plugin-manager/logs/operation-o3E2gy/pnpm.log",
			},
			{
				time: "00:42–00:49",
				phase: "安装（修复后）",
				title: "预写 allowBuilds 后 384s 装成：+51 包、84MB；2 个原生构建成功、cpu-features 可选失败、13 包要 Node 24",
				status: "warn",
				detail:
					"web profile `pnpm-workspace.yaml` 增加 allowBuilds: cloudflared/cpu-features/ssh2: true 与 minimumReleaseAgeExclude '@linxin666/*'（原已有 nodeLinker: hoisted）。重装 EXIT 0 / 384s（6m22s）：Packages +51（100%），cloudflared 与 ssh2 构建成功，cpu-features 可选构建因无 make 失败被跳过；输出 13 packages want Node ^24.22.3 || >=26.13.1（当前 22.24.0）、3 peer dependencies issues（dsh/react/react-dom）。package.json bundles 变为 [dsh-base, dsh-web-app, @linxin666/dsh-web-all]；node_modules 84MB（@linxin666 24 包 1944 文件 78.9MB）；dump-config 含 25 处 linxin666 条目。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 384s" },
					{ label: "node_modules", value: "84MB · 51 包" },
					{ label: "警告", value: "13 引擎 + 3 peer + 1 可选构建失败" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t01-install/{install-web-2.log,dump-web.txt} + t02-scan/",
			},
			{
				time: "00:49–00:50",
				phase: "静态安全扫描",
				title: "24 包 1944 文件 78.9MB：无恶意 eval/后门；new Function 全为 schemastery 样板；默认遥测/远程入口为注意点",
				status: "warn",
				detail:
					"扫描：eval 恶意调用 0，7 处 new Function 均为 schemastery `schema.callback`；child_process 11 个包逐处对应 ssh spawn、browser-view 启动 Chrome/CDP、win-bash 本地 runtime、task-board caffeinate/PowerShell、git、remote-bridge ps。敏感读取集中在 dsh-ssh（~/.dsh/dsh-ssh.json，README 披露 0600）与默认关闭的真实浏览器 CDP（realBrowserEnabled=false，9222）；外联域名为 dsh-market.com(22)、api.deepseek.com(12)、api.kimi.com/zenmux.ai/openrouter.ai/opencode.ai、api.github.com、api.cloudflare.com 等。设置页实见「匿名安装遥测」开关默认 ON（每天一次匿名心跳，列出本机在用家族插件）；remote-bridge 启动即打 [remote-bridge] protocol v1 listening on /ios/v1 与 ingress gate 127.0.0.1:45981，且 README 称手机 App 默认公网中继。",
				metrics: [
					{ label: "扫描范围", value: "24 包 · 1944 文件 · 78.9MB" },
					{ label: "恶意证据", value: "0（无 P0/P1）" },
					{ label: "默认开启", value: "匿名心跳 · remote 入口" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t02-scan/{scan.out,scan2.out}",
			},
			{
				time: "00:49–00:53",
				phase: "Web 启动与 UI 巡检",
				title: "dsh web :4388 <2s 响应，HTML 下发 19 个 linxin666 client 模块；9 界面/页签 0 报错，RSS 264MB",
				status: "ok",
				detail:
					"启动 `dsh 0.3.0-rc.3 --profile web --port 4388 --host 127.0.0.1 --no-open`：日志打出 remote-bridge listening / task-board-remote board.v1 served / push off；端口 <2s 可响应（401 鉴权门），RSS 263.9MB。带 token 登录后 HTML 含 `<html data-dsh-skin=\"blue-fantasy\">` 及 19 个 @linxin666/*/client.js（web-all/plugin-manager/market/remote-bridge/session-archive/i18n/diagrams/preset-center/task-board(-github/-team/-ssh)/liangshen/usage/pet/skin-center/browser-view/web-ui-settings/agents）。首次 Playwright 启动 chrome-headless-shell 缺共享库失败，设 LD_LIBRARY_PATH 到 ~/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu 并补装 CJK 字体（否则中文全豆腐块）后巡检 1440×900：首页（Blue Fantasy 壁纸+桌宠+今日消费/DeepSeek API ¥-0.03+梁神模式拨杆）、任务看板（Host revision 0、五列 待规划/待办/进行中…）、智能体（新建小队空态）、自动化任务（模板含每日简报/每周回顾）、插件页、设置、远程连接、Web 扩展，全部渲染成功；0 pageerror / 0 console error / 0 失败请求。截图中插件页半透明壁纸透出导致密集文字对比度偏低（记入 cons）。",
				metrics: [
					{ label: "服务就绪 / RSS", value: "<2s / 263.9MB" },
					{ label: "client 模块", value: "19 个 @linxin666" },
					{ label: "巡检结果", value: "0 报错 / 0 失败请求" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t03-web/{web.log,index-auth.html,ui-01-home.png,ui-02-taskboard.png,ui-05-plugins.png,ui-tour.out}",
			},
			{
				time: "00:53–00:57",
				phase: "headless 与设置页签",
				title: "headless 装 147s；rc.2 拒载提示清晰、rc.3 下 13/23 条目 pending 但任务 5s OK；工坊 9.0s 拉到 295 插件",
				status: "warn",
				detail:
					"headless profile 同样预写该项 yaml 后安装 EXIT 0 / 147s（2m16s），84MB，13 引擎警告/3 peer/cpu-features 失败。对照验证版本门禁：用 rc.2 跑「只回复 OK」→ 日志打印 skipping profile bundle @linxin666/dsh-web-all（需 >=0.3.0-rc.3，可用 allow-version 豁免）后正常输出 OK（5s）；切 rc.3 → 加载 bundle 但 warning: 13 entries did not activate，逐条 pending（等待 webServer / workspaceRegistry），任务仍 5s OK（GUI 全家桶不面向 headless）。重起 web（首轮 420s timeout 自然退出）后巡 Web 扩展 5 页签：皮肤（试穿/背景遮挡 0%/气泡不透明度）、宠物（4 只：蓝喉蜂虎/OUO Neko/鲸鱼娘原版/精致版）、创意工坊 9.0s 加载 dsh-market.com 目录（6 个分类/皮肤 67/宠物 12/插件 295/预设 33，卡片含作者/版本/安装数与 18.8k/14.1k 点赞）、使用统计（DeepSeek API ¥-0.03、轮询/货币设置），各页 3–9s、0 失败请求。",
				metrics: [
					{ label: "headless 安装", value: "147s / 84MB" },
					{ label: "headless 任务", value: "5s OK（13 条 pending）" },
					{ label: "工坊目录", value: "9.0s · 67 皮肤/12 宠物/295 插件/33 预设" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t04-headless,t03-web/ui-tour4.out,ui-tab-创意工坊.png}",
			},
			{
				time: "00:57–00:59",
				phase: "卸载与回滚",
				title: "remove 0s 干净还原 package.json/dump-config，但留下 6 处 ~/.dsh 状态（~44KB）、118MB pnpm store 与 yaml 改动",
				status: "warn",
				detail:
					"`plugin --profile web/headless remove @linxin666/dsh-web-all` 各耗时 73ms/25ms：package.json 回到 2 个内置 bundle、dump-config 中 linxin666 条目 25→0、node_modules 84MB→44K（留空作用域目录，已 rmdir）。但 ~/.dsh 留下 task-board/(12K)、dsh-agents/(8K)、dsh-usage/(12K)、dsh-session-archive/(8K)、pet.json、skin-center-active.json（共约 44KB，README 未提示），profile pnpm-workspace.yaml 的 allowBuilds/minimumReleaseAgeExclude 也未还原，pnpm store 残 118MB。按 00:49–00:57 mtime 逐项删除残留并还原本地 yaml 基线；复测普通 headless 任务 EXIT 0 / 5s / OK。",
				metrics: [
					{ label: "remove 耗时", value: "73ms / 25ms" },
					{ label: "残留状态", value: "6 处 · ~44KB · store 118MB" },
					{ label: "清理后任务", value: "5s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t05-remove-web.log,t05-remove-headless.log,t05-sanity/headless.log}",
			},
			{
				time: "01:00–01:05",
				phase: "评分",
				title: "3.8 · ★★★☆☆：外观/功能/工坊与中文文档加分，首装门槛、安装成本与卸载残留拉低可靠性和成本",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.3 / A 4.0 / C 3.9 / E 3.8 → 总分 3.8 · ★★★☆☆（gateResult=warn：security pass / installable pass / domestic pass / uninstallable warn；无封顶）。加分：docs 4.5（排障精确命中 ERR_PNPM_IGNORED_BUILDS 并照做成功）、场景/边界/触发/IO 4.0、交付完成度与增益 4.0；扣分：install 3.0（37s 失败后需手动配置 + 384s/147s + 84MB）、stability 3.0（仅 1 轮 UI 巡检）、errorHandling 3.5（无排障就撞墙 + 13 行 pending 噪音）、reversibility 3.5（残留 6 文件与 store/配置）、cost 3.0（10 分钟安装、264MB RSS、118MB store）、scan/permission 3.5（默认遥测与 remote 入口）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "五维", value: "T3.8 R3.3 A4.0 C3.9 E3.8" },
					{ label: "测试", value: "7 条全 pass（2 条人工介入）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0009.json",
			},
		],
		takeaways: [
			"pnpm 12 的构建脚本审批是硬门槛：README 三步直装在 37s 就撞 ERR_PNPM_IGNORED_BUILDS（cloudflared/cpu-features/ssh2），且失败后半挂载（package.json 有依赖但 dsh.profile.bundles 没条目），必须回滚或 remove 再 add；正确顺序是先把 allowBuilds 三项映射与 minimumReleaseAgeExclude 写进 profile pnpm-workspace.yaml 再 add（本次恢复备份重装 384s 成功）。",
			"DSH 版本门禁真会拦：@linxin666/dsh-web-all@0.4.28 声明 peer >=0.3.0-rc.3，rc.2 启动时会直接 skip bundle 并提示 allow-version/升级；评测这类最新插件前先备好对应 DSH（npx 拉 rc.3 首耗 212s），别误判为插件故障。",
			"GUI 全家桶要在 dsh web 里评：headless 下 13/23 条目 pending waiting webServer/workspaceRegistry（每次打 13 行警告但任务照常 5s OK）；真正验证必须起 dsh web + 无头浏览器（chrome-headless-shell 需 sysroot 的 LD_LIBRARY_PATH，WSL 无中文字体时要补 CJK 字体，否则截图全豆腐块）。",
			"实测发现两项默认隐私/暴露面：设置→Web 扩展→通用里的「匿名安装遥测」默认 ON（每天一次匿名心跳、上报本机家族插件清单）；server 启动日志 [remote-bridge] protocol v1 listening on /ios/v1 + ingress gate 127.0.0.1:45981，README 称手机 App 默认公网中继。评测要把这些从截图/日志里挑出来写进 cons，并在 advice 给开关路径。",
			"卸载别只看 remove 成功：package.json 与 dump-config 恢复干净、node_modules 84MB→44K、remove 仅 73ms，但 ~/.dsh 残留 task-board/、dsh-agents/、dsh-usage/、dsh-session-archive/、pet.json、skin-center-active.json 共 6 处（~44KB），profile 的 pnpm-workspace.yaml 改动保留，pnpm store 118MB 不回收；收尾要按 mtime 清理并还原 yaml。",
		],
	},
	"AGIDSH-E-2026-0010": {
		title: "DSH Desktop 2.0.29-next 实测：3.7 万星桌面壳跑通引导/插件/设置/恢复，代价 1.5GB 与默认隐私面",
		summary:
			"社区开源桌面客户端 anywhere-labs/dsh-desktop 2.0.29-next（GitHub 37,828 星 MIT，Linux x64 tar.gz 536,979,739B，sha256 9d04a3ce… 与 GitHub digest/SHA256SUMS/ModelScope 镜像三方一致，国内 CDN 47.3s 下完，解压 7s 得 1.5GB）。薄 Electron 宿主 + 内置官方 @deepseek-ai/dsh 0.3.0-rc.3 Host + 自备 runtime（Node 24.22.3/pnpm 11.28.5/Python 3.12.14），214 依赖。WSL2+WSLg 下补 5 个共享库 + --no-sandbox 启动后，独立 HOME 走完 6 页引导（插件市场/远程控制/Computer Use/Browser access 默认关，UEIP 体验计划默认开）→ 主界面/Plugins 241 条 210 enabled 0 failed → Add plugin 6s 装好 BrowserSkill 0.7.0 → Enable now 生效 → 详情页 Components 1 running/Versions Up to date → UI 卸载还原；Desktop settings 4 页签、Update check Up to date、恢复模式 #recovery 6 tabs 均实测。缺陷：`--export-diagnostics` 60s 超时、恢复模式 Quit/Quit and restart 不彻底（剩 6 进程需手杀）、不遵守 HOME 隔离写了真实 ~/.agents-anywhere 52KB、未登录账号未测模型对话；10 进程 RSS ~1,270MB。评分 3.6 · ★★★☆☆（T3.6/R3.4/A3.8/C3.9/E3.5，gate=warn：uninstallable warn）。",
		startedAt: "2026-12-17 01:26",
		endedAt: "2026-12-17 02:05",
		duration: "约 40 分钟（含 537MB 下载 47s、解压 7s、UI 巡检 9 轮截图与异常/恢复测试）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) + WSLg X11（DISPLAY=:0）· 隔离 HOME ~/agidsh-eval-runs/AGIDSH-E-2026-0010/home",
			"Electron 内置 Node 24.22.3 / pnpm 11.28.5 / Python 3.12.14 · 内置 DSH 0.3.0-rc.3 · 214 依赖",
			"LD_LIBRARY_PATH 指向 ~/.local/share/agidsh-eval/sysroot（libasound/libnspr4/libnss3/libnssutil3/libsmime3）· --no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335",
			"Playwright connectOverCDP 巡检 Electron 窗口（1280×813 / 引导 1040×693）· 未登录 DeepSeek（未测模型对话）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.4 / A 3.8 / C 3.9 / E 3.5 · gateResult=warn（security/installable/domestic pass，uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "01:26–01:31",
				phase: "供应链与下载校验",
				title: "37,828 星 MIT 的社区桌面壳；537MB tar.gz 经 ModelScope 镜像 47.3s 下完，三处哈希一致，解压 7s 得 1.5GB",
				status: "ok",
				detail:
					"preflight 插件行 anywhere-labs-dsh-desktop（37,443 星入库，GitHub 37,828 星 / 1,703 fork / 409 open issues / MIT / created 2026-08-13 / pushed 2026-12-16T16:45Z / 1.45GB / default master）。Release v2.0.29-next（published 2026-12-16T15:05:12Z）共 13 资产：12 个平台包 + SHA256SUMS.txt（1,215B，digest 2543b1de…）。Linux x64 tar.gz 536,979,739B，GitHub digest sha256:9d04a3ce306641d47d7c3b5758c0f1921ec22dc6facb65c8d8d21d546705bdf3；WSL 直连 GitHub 40s 超时/gh-proxy 13KB/s、ghfast 失败；改从 Windows 访问官方下载 API（指向 ModelScope CDN cdn-lfs-cn-1.modelscope.cn，仓库 t4wefan/deepseek-harness-desktop 181 文件）拿 Linux tar.gz：47.3s / 11.36MB/s 下完，实算 sha256 9d04a3ce… 与 GitHub digest、ModelScope 清单一致。tar 解压 7s 得 1.5GB：dsh-desktop-next 229MB、resources/app.asar 390,472,726B、resources 1.3GB（内置 runtime/x64/primary-runtime：runtime.json desktopVersion 2.0.29-next、payloadDigest 203b9b83…、node 24.22.3、pnpm 11.28.5、python 3.12.14、11 个 python 包如 numpy 2.3.5/pandas 3.0.1/python-docx 1.1.2/openpyxl 3.1.5/Pillow 12.3.0）。",
				metrics: [
					{ label: "仓库 / 许可", value: "37,828 星 · MIT · 1.45GB" },
					{ label: "安装包", value: "536,979,739B（537MB）" },
					{ label: "下载 / 解压", value: "47.3s（11.36MB/s）/ 7s → 1.5GB" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t00-probe/{repo.json,releases.json,SHA256SUMS.txt},t05-evidence/}",
			},
			{
				time: "01:31–01:35",
				phase: "静态审查与首次启动",
				title: "app.asar 390MB / 214 依赖，内置 @deepseek-ai/dsh 0.3.0-rc.3 与 @agents-anywhere 桥；WSL 补 5 库后启动，CDP 9335 拿到引导页",
				status: "warn",
				detail:
					"读 app.asar package.json：name dsh-desktop-next / version 2.0.29-next / main lib/main.js / engines node ^24.22.3 / license MIT / 214 dependencies；关键依赖 @deepseek-ai/dsh* 0.3.0-rc.3、@agents-anywhere/dsh-agent-bridge ^1.1.0、dsh-bridge-next 2.2.0、dsh-organize 0.1.0、dsh-tokens-anywhere 1.0.0、@deepseek-ai/dsh-session-telemetry；cordis.patch.yml 挂 desktop-next-capabilities/im-telegram/computer-use 并禁用 desktop-product-telemetry/product-analytics；host.cordis.patch.yml 用私用回环随机端口（host 127.0.0.1 port 0）。app-update.yml 指向 anywhere-labs/deepseek-harness-desktop（github provider）；字符串里出现 dshdesktop.cn/api/v1、/api/desktop/version、/api/downloads/{windows,mac} 与 X-DSH-Desktop-{Version,Channel,Installation-Id,Target-Version,App-Icon}。ldd 缺 5 个共享库：libasound.so.2、libnspr4.so、libnss3.so、libnssutil3.so、libsmime3.so，用 sysroot 的 LD_LIBRARY_PATH 补齐；以隔离 HOME + DISPLAY=:0 + WAYLAND_DISPLAY=wayland-0 + --no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335 启动，CDP /json/list 200：title 'DSH NEXT'、url dsh-app://shell/index.html?locale=en&platform=linux&frame=false#onboarding；窗口内 1040×693。",
				metrics: [
					{ label: "asar / 依赖", value: "390MB · 214 deps" },
					{ label: "内置 DSH", value: "0.3.0-rc.3" },
					{ label: "WSL 缺库", value: "5 个（sysroot 补齐）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t03-scan/package.json,t01-launch/app.log,t02-ui/{onboarding.png,onboarding.html}}",
			},
			{
				time: "01:35–01:36",
				phase: "6 页引导实测",
				title: "Welcome→Plugin market→Remote control→Computer Use→Browser access→Recovery 逐页点完；UEIP 体验计划默认 ON，其余高风险开关默认 OFF",
				status: "warn",
				detail:
					"Playwright 逐页读取并截图：1/6 Welcome to DSH NEXT（Profile 'desktop'，App icon Default/Classic）；2/6 Plugin market（dsh-community-market Beta / dsh-market / Custom plugin indexes，开关默认 OFF）；3/6 Remote control（Agents Anywhere 手机远程，开关默认 OFF）；4/6 Computer Use (Next)（权限 See/Click/Type，开关默认 OFF，有 Permission settings 入口）；5/6 Browser access（默认不开放，两档「This computer only」/「Local network Beta」）；6/6 Recovery（Recovery Assistant 说明 + Join User Experience Improvement Program 开关默认 ON，文案称收集云控特性预览与匿名交互指标、不收集对话/代码/本地路径/API keys）。点击「Finish and start」→ 应用有序重启：Host process.start node v24.22.3，host.start.complete durationMs=2189，boot.summary pluginsLoaded=68/slowest 132ms/observed 518ms，plugins.summary entries=241 enabled=210 active=210 failed=0 notLoaded=0 pending=0；页面转到 dsh-app://app/ title 'DeepSeek Harness'，1280×813。",
				metrics: [
					{ label: "引导页", value: "6 页全部可达（截图 onb-1..6）" },
					{ label: "默认开", value: "仅 UEIP 体验计划" },
					{ label: "Host 启动", value: "2,189ms · 68 插件首载 518ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{onb-1.png..onb-6.png,tour1.out,finish.out,t05-evidence/desktop-next.log}",
			},
			{
				time: "01:36–01:37",
				phase: "主界面与偏好落盘",
				title: "登录可选「Not now」进主界面；Desktop prefs 证实 loopback/port 0/browserAccess=false/closeToTray=true/experienceProgram=true",
				status: "ok",
				detail:
					"进主界面先弹「Desktop setup is complete / Sign in to DeepSeek … 也可在登录弹窗选 API key 或稍后再登录」，点 Not now 后进入主工作区：侧边栏 New Session(Ctrl N) / Plugins / Automation tasks / More / Workspaces(No sessions yet) / 底部 More，主区「Into the Unknown / Choose workspace / Standard mode」；1280×813 截图 main-02-hub.png。隔离 HOME 落盘 desktop-preferences.json：closeToTray=true、browserAccess=false、networkExposure=loopback、port=0、lanPort=0、notifications=true、jobCompleted=false、jobFailed=false、scheduleCompleted=true、scheduleFailed=true；desktop-preferences-extra.json：hostStartupTimeout=120、appIcon=default、topbarRestart=true、experienceProgram=true。profile desktop package.json：bundles=[@deepseek-ai/dsh-base, @deepseek-ai/dsh-web-app, @agents-anywhere/dsh-agent-bridge, @agents-anywhere/dsh-tokens-anywhere]，desktopNextAgentBridgeDefault=1、desktopNextTokensAnywhereDefault=1。Plugins 页可读 241 条目/210 enabled，源配置 dsh-community-market Beta 与 dsh-market；Agent Bridge 与 Tokens Anywhere 开关 ON，Remote Control / Computer Use / Plugin Organize / 浏览器访问类默认 OFF。另见一次「Unable to create default workspace. Use Choose workspace to select a folder.」提示。",
				metrics: [
					{ label: "主界面", value: "1280×813 · 弹窗可 Not now" },
					{ label: "监听面", value: "loopback · port 0（随机）" },
					{ label: "默认开关", value: "UEIP/AgentBridge/TokensAnywhere ON" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui/{main-02-hub.png,main-03-plugins.png},t05-evidence/{desktop-preferences.json,desktop-preferences-extra.json,desktop-profile-package.json}}",
			},
			{
				time: "01:37–01:39",
				phase: "Desktop settings 全页签",
				title: "4 页签真实数据：General/开关、Profiles&data 显示隔离路径、Browser access 局域网 Off、Diagnostics 启动上限 120s；Update check 5s 返回 Up to date",
				status: "ok",
				detail:
					"Ctrl+, / More→Settings 打开设置抽屉（左栏 General/Models/Agent presets/Tokens Anywhere/Desktop settings/Open configuration file/Export Diagnostics/Restart/Close），外层 General 显示 Language English、Appearance Light/Dark/System、Font size 14px、Default session permission Workspace Write、Work details Standard、On completion、All replies、Detailed、Queue、In-App Sidebar，以及数据管理「Upload session log when using the official model API」和「Version and updates Current version: 0.3.0-rc.3」。Desktop settings（DSH NEXT settings）4 页签：① General：App icon Default/Classic、Arrange sidebar footer icons in a row ON、Show reload and restart button in top bar ON、Desktop notifications OFF（WSLg 缺 libnotify 日志）、Background operation、System permissions、Setup wizard Reopen、App updates DSH NEXT · 2.0.29-next / Up to date / Linux builds update manually、Release notes、Check for updates、UEIP 开关 ON；② Profiles & data：Profile desktop Current/Available，Data directory 实际指向隔离 HOME 的 ~/.dsh（Change/Back up/Open data directory/Open Profile directory）；③ Browser access：Allow opening this Profile in a browser（默认关）、Local-network access (HTTPS required) Beta → Local-network HTTPS status Off，提示插件市场与远程控制已迁到 Plugins 页；④ Diagnostics：Diagnostic level Standard（保留 7 天/最长 200MiB、不记录对话内容）、Open log directory、Developer Tools、Recovery、Plugin service (Host) startup limit 120 seconds（60/120/180/300/600/No limit）、Open recovery assistant。点 Check for updates 后 5 秒内保持/返回 Up to date（dshdesktop.cn/api/desktop/version 可达）。",
				metrics: [
					{ label: "Desktop 页签", value: "4 个全渲染（截图 main-08/09/10）" },
					{ label: "更新检查", value: "Up to date（5s）" },
					{ label: "Host 启动上限", value: "120s（可调 60–600/无限制）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{main-07-settings.png,main-08-desktop-settings.png,main-09-desktop-settings-bottom.png,main-10-Profilesdata.png,main-10-Browseraccess.png,main-10-Diagnostics.png,main-11-update-check.png}",
			},
			{
				time: "01:41–01:44",
				phase: "UI 安装/启用插件",
				title: "Add plugin 对话框（Registry + 国内镜像）实测 6s 装好 BrowserSkill 0.7.0；Enable now 写入 bundles，插件计数 241→242 / 210→211 / 0 failed",
				status: "ok",
				detail:
					"Plugins → Add plugin 弹窗：输入框「Enter the plugin's package name, GitHub repository address, or local directory path」placeholder dsh-plugin-whale-pet，安装指引折叠、Registry 与 Mainland China mirror 选择、黄色安全警告（Install only plugins you trust…）。先试填 dshmarket@1.88.3 被拒提示「This plugin is already installed. To upgrade it, uninstall it and install it again」（profile 未装该包，疑似已安装判定 bug，记入 cons）；改填 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0：Preparing→Installing→6s Installed（Version 0.7.0，按钮 Enable now）；点 Enable now 后应用重启：profile package.json dependencies 写入 @wxg-prc-cpg/browser-skill-dsh-plugin: 0.7.0 且 bundles 追加该项，日志 plugins.summary entries=242 enabled=211 active=211 failed=0；Plugins 页「Installed plugins」出现该插件（开关 ON），进入详情页实测：标题 @wxg-prc-cpg/browser-skill-dsh-plugin v0.7.0、README 完整渲染、Uninstall 按钮、Components「1 total · 1 running」/ browserskill Running、Versions「Check again / Up to date / Last checked at 01:44」、Source「Code source @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0 / Current version 0.7.0」；node_modules 安装于 profile/desktop/node_modules（~360K）。",
				metrics: [
					{ label: "UI 安装耗时", value: "6s（0.7.0）" },
					{ label: "启用后", value: "242 条 / 211 active / 0 failed" },
					{ label: "详情页", value: "Components 1 running · Versions Up to date" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{main-12-addplugin.png,main-13-addplugin-filled.png,main-14-addplugin-result.png,main-19-plugin-detail.png,enable-now.out,bs-addplugin-run.out}",
			},
			{
				time: "01:45–01:46",
				phase: "UI 卸载插件",
				title: "确认卸载后 profile 依赖/bundles 还原、插件计数 242→241 / 211→210；残留空作用域目录与 .plugin-manager/logs（profile 80KB）",
				status: "warn",
				detail:
					"插件详情页点 Uninstall → 确认弹窗「Uninstall \"@wxg-prc-cpg/browser-skill-dsh-plugin\"? What it provides goes away once it is uninstalled. Cancel / Uninstall」→ 确认后卸载成功：profile package.json dependencies 清空、bundles 回到 4 个内置项，日志 plugins.summary 242→241 entries、211→210 active、0 failed；未重启 Host 的即时状态正常。检查残留：profiles/desktop 80K，仍有空目录 node_modules/@wxg-prc-cpg、node_modules/.bin、.pnpm 与 .plugin-manager/logs/operation-*（约 90KB），其余 pnpm-lock 115B、desktop-next.cordis.patch.json 3B 为基线文件。评测收尾统一清理了隔离 HOME 与真实 HOME 的 ~/.agents-anywhere（52KB，应用无视 HOME 隔离写入，见下一步）。",
				metrics: [
					{ label: "卸载后计数", value: "241 / 210 / 0 failed" },
					{ label: "profile 体积", value: "80KB（含空目录/日志残留）" },
					{ label: "package.json", value: "依赖清空 · bundles 4 项" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui/{main-20-uninstall.png,uninstall-ui.out,uninstall2.out},t05-evidence/desktop-profile-package.json}",
			},
			{
				time: "01:46–01:50",
				phase: "异常面与恢复模式",
				title: "单实例/无显示/坏 DISPLAY/缺库均有回执；`--export-diagnostics` 60s 超时无 zip；#recovery 6 tabs 打开但 Quit and restart 仍回恢复页、Quit 后 6 进程残留",
				status: "fail",
				detail:
					"异常面：① 二次启动（同数据目录）：0s 退出，日志 113B（仅 GPU persistent cache error），未开新窗；② 独立新 HOME + 无 DISPLAY/WAYLAND：不报错，反而启动 Host 并打印 `dsh web: http://127.0.0.1:35469/?token=<redacted>`，随后挂起 20s 被 timeout 杀死（exit 124）；③ HOME=新目录 + DISPLAY=:99：0s exit 1，`ERROR:ui/ozone/platform_x11/ozone_platform_x11.cc:257] Missing X server or $DISPLAY` + `The platform failed to initialize. Exiting.`；④ 不设 LD_LIBRARY_PATH：exit 127 `error while loading shared libraries: libnspr4.so: cannot open shared object file`；⑤ `dsh-desktop-next --export-diagnostics`（新 HOME）：60s 超时 exit 124、无 zip 路径、日志仅 Gtk 断言。恢复模式：Settings→Desktop settings→Diagnostics→Open recovery assistant，页面转到 dsh-app://shell/index.html?...#recovery，6 tab（Quick recovery/Plugin management/Rollback/Switch Profile/Reset & data/Diagnostics），文案「Recovery Mode opened manually / Current Profile: desktop / Profile folder <隔离路径> / Normal startup is paused」+ Safe Mode / Repair Profile / 启动上限选项 + 底部 Quit and restart / Quit 按钮；截图 main-22-recovery.png。点 Quit and restart 后回到 #recovery（未能回到普通会话）；再点 Quit 关闭窗口但仍有 6 个 dsh-desktop-next 进程在跑，最终由外部 pkill 收尾（日志 host.stop.complete 215ms）。另：真实用户主目录出现应用创建的 ~/.agents-anywhere/dsh-agent-bridge（52KB，含 bin/、logs/bridge-000001.ndjson、endpoints、startup.json），隔离 HOME 内为 connector-v3 缓存；已手删真实目录。",
				metrics: [
					{ label: "坏 DISPLAY", value: "exit 1 · Missing X server" },
					{ label: "无显示", value: "起 Host 打印 token 链接后挂起" },
					{ label: "导出诊断", value: "60s 超时 · 无 zip（fail）" },
					{ label: "恢复模式", value: "6 tabs 可开；退出/Quit 不彻底" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t04-neg/{second-instance.log,no-display2.log,bad-display.log,no-sysroot.log,diag.out},t02-ui/{main-22-recovery.png,recovery3.out,recovery4.out},t05-evidence/app.log}",
			},
			{
				time: "01:50–02:05",
				phase: "资源、清理与评分",
				title: "10 进程总 RSS ~1,270MB；清理应用/HOME/真实 ~/.agents-anywhere 后 0 进程 0 端口；评分 3.6 · ★★★☆☆ 并上线",
				status: "ok",
				detail:
					"资源：运行期 10 个进程（Electron main/browser/renderer ×…、GPU、NetworkService utility、2×zygote、2×meshcall-router）总 RSS 约 1,270MB（Host pid 1045 约 345–410MB、renderer 256MB、gpu ~74MB 等）；监听 127.0.0.1:9335（调试）、127.0.0.1:18940/43019、MeshCall Router 127.0.0.1:40445/37707（临时）；隔离 HOME 首次约 14MB。清理：pkill 结束全部 DSH-NEXT-2.0.29-next 进程后 0 残留、端口释放；删除 app（1.5GB）、隔离 HOME/诊断/无显示/坏显示测试 HOME，保留 t02-ui 截图（onb-1..6、main-* 共 30+ 张）、t03-scan、t04-neg、t05-evidence（约 6MB）；删除真实主目录 ~/.agents-anywhere；确认真实 ~/.dsh 01:30 后无改动。评分：五维 T 3.6 / R 3.4 / A 3.8 / C 3.9 / E 3.5 → total 3.6 · ★★★☆☆（gateResult=warn，uninstallable warn；无封顶）；tests 9 条（7 pass / 2 partial）。",
				metrics: [
					{ label: "运行内存", value: "10 进程 · ~1,270MB RSS" },
					{ label: "清理后", value: "0 进程 · 0 端口 · 证据留 6MB" },
					{ label: "总分", value: "3.6 · ★★★☆☆（gate=warn）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0010.json + ~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui,t03-scan,t04-neg,t05-evidence}",
			},
		],
		takeaways: [
			"桌面 Electron 客户端能在 WSL 里做真 UI 评测：WSLg 提供 DISPLAY=:0/WAYLAND_DISPLAY，补 sysroot 的 5 个 Electron 共享库（libasound/libnspr4/libnss3/libnssutil3/libsmime3）+ `--no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335` 后，Playwright connectOverCDP 可直接操控真实桌面窗口完成引导/插件管理/设置/恢复模式截图与点击；比盲跑 headless 更接近桌面产品。",
			"HOME 隔离对这类桌面应用不彻底：设置 HOME/XDG_* 能隔离 ~/.dsh、Electron user-data（14MB），但 dsh-desktop-next 仍会在真实用户主目录创建 ~/.agents-anywhere/dsh-agent-bridge（52KB）并起本地 MeshCall Router 端口；评测完必须检查真实家目录 mtime 并清理，报告也要提醒用户。",
			"GitHub Release 大文件下载继续走国内 CDN/镜像：本次 537MB tar.gz WSL 直连 GitHub 超时、gh-proxy 13KB/s；改从官方下载 API 指向的 ModelScope CN CDN（t4wefan/deepseek-harness-desktop）47.3s 下完，且必须先核对 GitHub digest/SHA256SUMS（9d04a3ce…）再解压；dshdesktop.cn 的 /api/downloads/windows?channel=next 也可用（10MB/s 级）。",
			"桌面客户端的退出/诊断路径要单独实测：README 提的 `--export-diagnostics` 在 Linux tar.gz 下卡 60s 不出 zip；恢复模式打开可靠（原因+6 tabs），但 WSLg 下「Quit and restart」回到恢复页、「Quit」后 6 个 Electron/子进程仍在（需外部 kill 并查端口）；无 DISPLAY 时还会起 Host 并打印带 token 的本地 web 链接挂住——这些都不要当成功，写进 errorHandling/cons。",
			"隐私默认面逐页截图核对：这版把 Plugin market/Remote control/Computer Use/Browser access 默认关（加分），但引导第 6 页 UEIP 体验计划默认 ON（prefs experienceProgram=true）、Plugins 页 Agent Bridge/Tokens Anywhere 默认启用并监听本地端口、真实 HOME 被写 ~/.agents-anywhere；桌面壳类产品评测固定查这些默认值并给关闭路径。",
		],
	},
};

export function chronicleForCode(code: string): EvalChronicle | null {
	return EVAL_CHRONICLES[code] ?? null;
}
