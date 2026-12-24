#!/usr/bin/env node
/**
 * R-01 校验：Windows /start 实机复验的结构性检查（内容口径由 validate:copy 负责）。
 *  - Windows 轨已实跑（verified: true）；macOS 轨如实标注未实跑（verified: false）
 *  - 分支卡 ≥8 张、id 唯一、必需主题齐（npx 卡住 / 3080 / Node / pnpm / 401 / 模型与输入框 / 中文路径）
 *  - 每张分支卡六件套字段齐全（标题 / 指纹 / 你看到 / 下一步数组 / 换路 / 问小鱼）
 *  - 实机截图 ≥6 张且 public/start/ 下文件存在、体积 > 8KB
 * 用法：node scripts/validate-start.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = fs.readFileSync(path.join(root, "src", "data", "start-steps.ts"), "utf8");
const errors = [];
const ok = [];
const err = (m) => errors.push(m);

// 1) OS 轨状态
const winBlock = src.match(/key:\s*"windows"[\s\S]*?verified:\s*(true|false)/);
if (!winBlock || winBlock[1] !== "true") err('windows 轨必须 verified: true（R-01 实机复验完成）');
else ok.push("windows 轨 verified: true");
const macBlock = src.match(/key:\s*"macos"[\s\S]*?verified:\s*(true|false)/);
if (!macBlock || macBlock[1] !== "false") err("macos 轨必须保留 verified: false（本轮只做文档走查）");
else ok.push("macos 轨 verified: false（文档走查）");
if (!/version:\s*"0\.3\.0-rc\.4"/.test(src)) err("START_META.version 应为 0.3.0-rc.4");
if (!/verifiedAt:\s*"2026-12-23"/.test(src)) err("START_META.verifiedAt 应为 2026-12-23");

// 2) 分支卡
const startIdx = src.indexOf("export const START_BRANCHES");
const endIdx = src.indexOf("export const START_SHOTS");
if (startIdx < 0 || endIdx < 0) {
	err("找不到 START_BRANCHES / START_SHOTS 导出");
} else {
	const seg = src.slice(startIdx, endIdx);
	const ids = [...seg.matchAll(/id:\s*"(W\d+)"/g)].map((m) => m[1]);
	const n = ids.length;
	if (n < 8) err(`分支卡只有 ${n} 张，要求 ≥8`);
	if (new Set(ids).size !== n) err("分支卡 id 有重复");
	for (const need of ["W01", "W02", "W03", "W04", "W05", "W06", "W07", "W08"]) {
		if (!ids.includes(need)) err(`缺必需分支 ${need}`);
	}
	const fields = ["observed:", "titleZh:", "titleEn:", "fp:", "seenZh:", "seenEn:", "nextZh:", "nextEn:", "stopZh:", "stopEn:", "ask:"];
	for (const f of fields) {
		const c = (seg.match(new RegExp(`\\b${f.replace(":", "")}:`, "g")) || []).length;
		if (c !== n) err(`分支卡字段 ${f} 出现 ${c} 次，应为 ${n}`);
	}
	const observed = (seg.match(/observed:\s*true/g) || []).length;
	if (!ids.length) err("未解析到分支卡");
	ok.push(`分支卡 ${n} 张（${observed} 张本机实测 / ${n - observed} 张已知现象），编号 ${ids[0]}–${ids[ids.length - 1]}`);
}

// 3) 实机截图
const shotsSeg = endIdx >= 0 ? src.slice(endIdx) : "";
const files = [...shotsSeg.matchAll(/file:\s*"(win-[^"]+\.(?:png|webp))"/g)].map((m) => m[1]);
if (files.length < 6) err(`实机截图只有 ${files.length} 张，要求 ≥6`);
let shotBytes = 0;
for (const f of files) {
	const p = path.join(root, "public", "start", f);
	if (!fs.existsSync(p)) {
		err(`缺截图文件 public/start/${f}`);
		continue;
	}
	const size = fs.statSync(p).size;
	shotBytes += size;
	if (size < 8 * 1024) err(`public/start/${f} 仅 ${size}B，疑似空图或未脱敏缩略图`);
}
// 反向：public/start 下不应有未被引用的散图
const dir = path.join(root, "public", "start");
if (fs.existsSync(dir)) {
	for (const f of fs.readdirSync(dir)) {
		if ((f.endsWith(".png") || f.endsWith(".webp")) && !files.includes(f)) err(`public/start/${f} 未被 START_SHOTS 引用`);
	}
}
ok.push(`实机截图 ${files.length} 张，public/start/ 全部存在（合计 ${(shotBytes / 1024).toFixed(0)}KB）`);

// 4) 步骤与分支的实测数字（防回退到旧说法 1–2 分钟）
if (!/365 秒/.test(src)) err("Windows 轨缺少实测数字「365 秒」");

const report = { branches: "see above", shots: files.length, errors: errors.length };
if (errors.length) {
	console.error(`FAIL (${errors.length}):`);
	for (const e of errors) console.error("  - " + e);
	process.exit(1);
}
for (const line of ok) console.log("  ✓ " + line);
console.log("\nOK · validate:start passed");
