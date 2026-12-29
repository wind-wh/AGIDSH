#!/usr/bin/env node
/** V1.62.0 Phase 3 浏览器抽查：桌面/手机横向溢出、H1 唯一、零 JS 异常 + 截图。 */
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire("/home/uwind/.cache/pw-runner/package.json");
const { chromium } = require("playwright-core");
const BASE = (process.env.BASE || "http://127.0.0.1:4399").replace(/\/$/, "");
const OUT = process.env.OUT || "/tmp/p3-ui";
fs.mkdirSync(OUT, { recursive: true });

const PATHS = [
	["troubleshooting", "/troubleshooting/"],
	["releases", "/releases/"],
	["plugin", "/plugins/michengai-dsh-archive-manager/"],
	["start", "/start/"],
	["badge-ref", "/dsh-plugin-index/"],
];
const VIEWPORTS = [
	["desktop", { width: 1366, height: 900 }],
	["mobile", { width: 390, height: 844 }],
];

const browser = await chromium.launch({
	headless: true,
	executablePath: "/home/uwind/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell",
	env: {
		...process.env,
		LD_LIBRARY_PATH: "/home/uwind/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu:/home/uwind/.local/share/agidsh-eval/libs",
	},
});

let bad = 0;
for (const [vpName, viewport] of VIEWPORTS) {
	const page = await browser.newPage({ viewport });
	const errors = [];
	page.on("pageerror", (e) => errors.push(String(e)));
	for (const [name, p] of PATHS) {
		errors.length = 0;
		const res = await page.goto(`${BASE}${p}`, { waitUntil: "domcontentloaded" });
		await page.waitForTimeout(350);
		const m = await page.evaluate(() => ({
			h1: document.querySelectorAll("h1").length,
			sw: document.documentElement.scrollWidth,
			iw: window.innerWidth,
			status: document.readyState,
		}));
		const overflow = Math.max(0, m.sw - m.iw);
		const ok = res.status() === 200 && m.h1 === 1 && overflow <= 2 && errors.length === 0;
		if (!ok) bad += 1;
		console.log(`${ok ? "PASS" : "FAIL"} ${vpName} ${p} status=${res.status()} h1=${m.h1} overflow=${overflow} errs=${errors.length}`);
		await page.screenshot({ path: `${OUT}/${vpName}-${name}.png`, fullPage: false });
	}
	await page.close();
}
await browser.close();
console.log(`P3_UI_CHECK: bad=${bad}`);
process.exit(bad ? 1 : 0);
