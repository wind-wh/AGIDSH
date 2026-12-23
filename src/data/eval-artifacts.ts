/**
 * 评测产物登记表（TRACE-DSH EVALUATION ARTIFACTS）。
 * 只登记真实评测中由被测插件生成、且已持久归档到 public/artifacts/ 的交付物；
 * 文件名 / 大小 / SHA-256 必须与磁盘文件一致；demo 不登记。
 * 页面：/zh-CN/eval/{evalCode}/artifact/（评测报告 Tab 与独立评测页自动出现「实测产物」区块）。
 */
export interface EvalArtifactMetric {
	label: string;
	value: string;
}

/** 浏览器验收截图：被测插件在视觉门禁/验收阶段自动截取，截图同样属于评测产物，原样归档 */
export interface EvalArtifactScreenshot {
	file: string;
	width: number;
	height: number;
	theme: "light" | "dark";
	bytes: number;
	sha256: string;
}

export interface EvalArtifact {
	id: string;
	taskId: string;
	title: string;
	summary: string;
	kind: string;
	/** 站内绝对路径，文件放在 public/ 下（原样归档，不加工） */
	file: string;
	/** 静态截图（可选，用于无 JS 回退与 og:image） */
	poster?: string;
	/** 浏览器验收截图（同样算评测产物，全部原样归档） */
	screenshots?: EvalArtifactScreenshot[];
	bytes: number;
	sha256: string;
	generatedAt: string;
	tool: string;
	task: string;
	format: string;
	runtime: string;
	metrics: EvalArtifactMetric[];
	provenance: string[];
	note?: string;
}

export const EVAL_ARTIFACTS: Record<string, EvalArtifact[]> = {
	"AGIDSH-E-2026-0001": [
		{
			id: "request-flow",
			taskId: "T-01",
			title: "emdash-trial 运行时请求架构图",
			summary:
				"被测插件 archify 读取本站源码后生成的单文件交互架构图：访客浏览器、小深蓝脚本、Astro SSR 与中间件、页面/API、向量检索、SQLite 与外部模型调用——一条请求如何走完全景可视。",
			kind: "可交互 HTML · 自包含单文件",
			file: "/artifacts/AGIDSH-E-2026-0001/emdash-request-flow.html",
			poster: "/artifacts/AGIDSH-E-2026-0001/poster.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-1440x900-light.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 139518,
					sha256: "e6ab33438f41557524c6ba7f2cada32c957f6164e943aa73fcdc446fe424838a",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-1440x900-dark.png",
					width: 1440,
					height: 900,
					theme: "dark",
					bytes: 162506,
					sha256: "2de2c33d0fd6a8a4793b05139c563ff6a2d80f25bd449e477b9574767a4d6095",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-2048x1320-light.png",
					width: 2048,
					height: 1320,
					theme: "light",
					bytes: 213049,
					sha256: "652a7b754e7b478da10191bd670e91e0de6b4f74a7c0bb47c2e8f1a6ad15575e",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-2048x1320-dark.png",
					width: 2048,
					height: 1320,
					theme: "dark",
					bytes: 249922,
					sha256: "aa509ffbf85c1dc60f7252bd85294d6e24bf83dda31e59ad68e91cc970692129",
				},
			],
			bytes: 972442,
			sha256: "15c1a4c8566a1340813de3fecbcbd01d93200c991e803b6f3c47d4fbc0ab2315",
			generatedAt: "2026-12-16 12:52",
			tool: "archify · @tt-a1i/archify-dsh@1.2.0（内置技能 3.3.0）",
			task: "梳理 emdash-trial 的运行时请求链路并交付可交互架构图（T-01 复现归档）",
			format: "HTML（内联 CSS/JS，无外部依赖）",
			runtime: "离线可用，浏览器直接打开",
			metrics: [
				{ label: "交付门禁", value: "validate / deliver / check / browser-check 全过" },
				{ label: "实测耗时", value: "292s（生成 → 定稿，EXIT 0）" },
				{ label: "图中结构", value: "18 个组件 · 26 条连线 · 4 张说明卡" },
				{ label: "浏览器验收", value: "1440×900 与 2048×1320 各浅/深，共 4 张" },
				{ label: "最终收据", value: "review-2 · finalize 2.7s · 诊断 0 条" },
				{ label: "视觉复核提示", value: "12 处交叉 / 8 处绕行（可读性提示，不拦交付）" },
				{ label: "源码引用", value: "节点标注源码相对路径（项目无 Git 元数据）" },
			],
			provenance: [
				"由被测插件 archify 1.2.0 在 DSH 0.3.0-rc.2（WSL Ubuntu 26.04 · Node 22.24.0）的 headless 评测会话中直接生成，对应评测任务 T-01。",
				"归档文件与插件交付产物逐字节一致（SHA-256 15c1a4c8…）；本站未改写脚本、样式或节点内容，仅原样放在站内供访问。",
				"自动门禁 validate / deliver / check / browser-check 全部通过；浏览器验收在 1440×900 与 2048×1320 各做浅/深两套渲染，最终收据 review-2 耗时 2.7s、诊断 0 条。",
				"浏览器验收截取的 4 张截图（1440×900 与 2048×1320 各浅色/深色）与主产物同源、同为插件交付物，原样归档在 public/artifacts/AGIDSH-E-2026-0001/screenshots/，未裁剪、未调色、未二次压缩。",
				"本次为评测的复现归档运行（292s，EXIT 0）；评测首次运行 480s 超时未收尾（见评测报告 T-01 / T-02），两次的插件版本、DSH 版本与任务相同。",
				"项目当时没有 Git 元数据：图中节点标注源码相对路径（如 src/middleware.ts）而非固定 commit 链接；视觉复核工具另提示 12 处连线交叉 / 8 处绕行，属可读性提示。",
			],
			note: "归档说明：评测首跑的临时产物（989,923 B）未持久化；本页展示的是同一任务复现归档的副本（972,442 B），布局与字节数与首跑不同，评测分数与结论未因归档复现改动。",
		},
	],
};

export function artifactsForCode(code: string): EvalArtifact[] {
	return EVAL_ARTIFACTS[code] ?? [];
}

/** 989,923 → "989,923 B（967 KB）" */
export function formatBytes(n: number): string {
	if (!Number.isFinite(n) || n <= 0) return "—";
	const b = n.toLocaleString("en-US");
	if (n < 1024) return `${b} B`;
	return `${b} B（${(n / 1024).toFixed(n >= 102400 ? 0 : 1)} KB）`;
}
