/** 站点语言配置：与 astro.config.mjs 的 i18n.locales 保持一致。
 *  顺序必须与 getRelativeLocaleUrlList() 的返回顺序相同。 */
export const SITE_LOCALES = [
	{ code: "en", label: "English" },
	{ code: "zh-CN", label: "中文" },
] as const;

export type SiteLocale = (typeof SITE_LOCALES)[number]["code"];
