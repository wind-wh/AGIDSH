/** 站点语言配置：中文单语站（2026-12-24 起只保留 zh-CN）。 */
export const SITE_LOCALES = [{ code: "zh-CN", label: "中文" }] as const;

export type SiteLocale = (typeof SITE_LOCALES)[number]["code"];
