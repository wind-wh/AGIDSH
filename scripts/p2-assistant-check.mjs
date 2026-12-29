import { createRequire } from "node:module";
const require = createRequire("/home/uwind/.cache/pw-runner/package.json");
const { chromium } = require("playwright-core");
const BASE = process.env.BASE || "http://127.0.0.1:4399";
const browser = await chromium.launch({
	headless: true,
	executablePath: "/home/uwind/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell",
	env: {
		...process.env,
		LD_LIBRARY_PATH: "/home/uwind/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu:/home/uwind/.local/share/agidsh-eval/libs",
	},
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
const apiCalls = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("request", (r) => {
	if (r.url().includes("/api/chat-history")) apiCalls.push(r.url());
});
await page.goto(BASE + "/", { waitUntil: "networkidle" });
const initialCalls = apiCalls.length;
const launch = page.locator(".xsl-assistant .launch, .launch").first();
const launchCount = await launch.count();
if (launchCount) await launch.click();
await page.waitForTimeout(1200);
const afterClickCalls = apiCalls.length;
const panelOn = await page.locator(".panel.on").count();
console.log(JSON.stringify({ initialCalls, afterClickCalls, launchCount, panelOn, errors }));
await browser.close();
process.exit(initialCalls === 0 && afterClickCalls > 0 && panelOn > 0 && errors.length === 0 ? 0 : 1);
