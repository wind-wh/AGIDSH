/**
 * 列表页的排序与筛选定义。
 * 排序 → 走服务端 orderBy（快）；类型筛选 → platform 在库里是 JSON 数组，只能本地全量过滤。
 */

export interface SortDef {
	key: string;
	field: string;
	dir: "asc" | "desc";
	en: string;
	zh: string;
}

export const PLUGIN_SORTS: SortDef[] = [
	{ key: "stars", field: "stars", dir: "desc", en: "Most starred", zh: "Star 最多" },
	{ key: "updated", field: "last_push", dir: "desc", en: "Recently updated", zh: "最近更新" },
	{ key: "name", field: "title", dir: "asc", en: "Name A–Z", zh: "名称 A–Z" },
];

export const AUTHOR_SORTS: SortDef[] = [
	{ key: "plugins", field: "plugin_count", dir: "desc", en: "Most plugins", zh: "插件最多" },
	{ key: "stars", field: "stars", dir: "desc", en: "Most starred", zh: "Star 最多" },
	{ key: "name", field: "title", dir: "asc", en: "Name A–Z", zh: "名称 A–Z" },
];

export const POST_SORTS: SortDef[] = [
	{ key: "newest", field: "source_date", dir: "desc", en: "Newest first", zh: "最新优先" },
	{ key: "name", field: "title", dir: "asc", en: "Name A–Z", zh: "名称 A–Z" },
];

export const PLATFORM_FILTERS = [
	{ key: "", en: "All types", zh: "全部类型" },
	{ key: "plugin", en: "Plugins", zh: "插件" },
	{ key: "desktop-client", en: "Clients", zh: "客户端" },
	{ key: "marketplace", en: "Markets", zh: "市场" },
	{ key: "runtime-router", en: "Routers", zh: "路由" },
	{ key: "skill", en: "Skills", zh: "技能" },
];

export function sortsFor(kind: string): SortDef[] {
	if (kind === "plugins") return PLUGIN_SORTS;
	if (kind === "authors") return AUTHOR_SORTS;
	return POST_SORTS;
}

/** 取有效排序（非法参数回落到第一个）。 */
export function resolveSort(kind: string, raw: string | null | undefined): SortDef {
	const list = sortsFor(kind);
	return list.find((s) => s.key === raw) ?? list[0];
}

/** platform 在库里存成 JSON 数组字符串，例如 '["plugin"]'。 */
export function platformsOf(value: unknown): string[] {
	if (Array.isArray(value)) return value.map(String);
	if (typeof value === "string") {
		try {
			const parsed = JSON.parse(value);
			return Array.isArray(parsed) ? parsed.map(String) : [value];
		} catch {
			return value
				.split(",")
				.map((x) => x.trim())
				.filter(Boolean);
		}
	}
	return [];
}

export function hasPlatform(entry: unknown, key: string): boolean {
	if (!key) return true;
	return platformsOf((entry as { data?: { platform?: unknown } })?.data?.platform).includes(key);
}

/** 本地排序比较器（title 走 localeCompare，其余按数值）。 */
export function compareBy(field: string, a: unknown, b: unknown): number {
	const pick = (row: unknown) => {
		const obj = row as Record<string, unknown>;
		const data = (obj?.data ?? {}) as Record<string, unknown>;
		return data[field] ?? obj?.[field];
	};
	const va = pick(a);
	const vb = pick(b);
	if (field === "title") return String(va ?? "").localeCompare(String(vb ?? ""), undefined, { numeric: true });
	return Number(va ?? 0) - Number(vb ?? 0);
}

/** 全量拉取集合（本地过滤用），最多 12 批 × 1000 条。
 *  extra：除 orderBy / 分页之外的查询条件（例如 locale），原样透传给集合接口。 */
export async function fetchAllEntries(
	getCollection: (
		collection: string,
		opts: Record<string, unknown>,
	) => Promise<{ entries: unknown[]; nextCursor?: string; cacheHint?: unknown }>,
	collection: string,
	orderBy: Record<string, "asc" | "desc">,
	setCache?: (hint: unknown) => void,
	extra?: Record<string, unknown>,
): Promise<unknown[]> {
	const all: unknown[] = [];
	let cur: string | undefined;
	for (let i = 0; i < 12; i++) {
		const { entries, nextCursor, cacheHint } = await getCollection(collection, {
			orderBy,
			limit: 1000,
			cursor: cur,
			...(extra ?? {}),
		});
		if (cacheHint && setCache) setCache(cacheHint);
		all.push(...entries);
		if (!nextCursor) break;
		cur = nextCursor;
	}
	return all;
}
