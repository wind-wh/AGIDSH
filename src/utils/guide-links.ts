/**
 * 指南旧链接 → 直达 200 地址工具（供 Astro 组件渲染 href 使用）。
 * 凡已激活 301 的旧地址一律替换为其最终 target，避免站内 href 产生 301 跳转或触发全站自检内链失败。
 */
import { resolveLegacyGuide } from "../data/guide/legacy-redirects";

export function toDirectGuideHref(href: string): string {
	if (!href) return href;
	if (!href.startsWith("/") && !href.startsWith("dsharness-guide")) return href;
	const withSlash = href.startsWith("/") ? href : "/" + href;
	const pure = withSlash.split("#")[0].split("?")[0];
	const withTail = pure.endsWith("/") ? pure : pure + "/";
	const res = resolveLegacyGuide(withTail);
	if (res && res.status === 301 && res.location) {
		const hash = withSlash.includes("#") ? "#" + withSlash.split("#")[1] : "";
		return res.location + hash;
	}
	return withSlash;
}
