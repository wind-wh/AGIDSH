/** GET /api/plugins-directory —— 全库目录工作台原地筛选 / 分页的公开 JSON 接口。
 *  只输出目录公开事实字段；支持 q / cat / sort / l0 / kind / page。 */
import type { APIRoute } from "astro";
import { isL2Slug } from "../../data/taxonomy";
import { listDirectory, type DirSort } from "../../utils/library-directory";
import { getCuratedCards } from "../../utils/curation-data";

export const prerender = false;

const L0_OK = new Set(["all", "pass", "warn", "risk", "unchecked"]);

export const GET: APIRoute = async ({ url }) => {
	const p = url.searchParams;
	const q = (p.get("q") ?? "").trim().slice(0, 80);
	const catRaw = (p.get("cat") ?? "").trim();
	const cat = isL2Slug(catRaw) ? catRaw : "";
	const sortRaw = (p.get("sort") ?? "").trim();
	const sort: DirSort = sortRaw === "updated" || sortRaw === "name" ? sortRaw : "stars";
	const l0Raw = (p.get("l0") ?? "").trim();
	const l0 = L0_OK.has(l0Raw) ? l0Raw : "all";
	const kindRaw = (p.get("kind") ?? "").trim();
	const kind = /^[a-z]{2,20}$/.test(kindRaw) ? kindRaw : "all";
	const page = Math.max(1, Math.floor(Number(p.get("page")) || 1));

	const res = listDirectory({
		q,
		cat: cat || undefined,
		sort,
		l0: l0 === "all" ? undefined : l0,
		kind: kind === "all" ? undefined : kind,
		page,
	});
	const curatedSet = new Set(getCuratedCards().map((c) => c.slug));
	const rows = res.rows.map((r) => ({
		slug: r.slug,
		href: `/plugins/${encodeURIComponent(r.slug)}/`,
		title: r.title,
		owner: r.owner,
		repo: r.repo,
		desc: r.description,
		stars: r.stars,
		cats: r.categories,
		l0: r.l0,
		kind: r.kind,
		lastPush: r.lastPush ? r.lastPush.slice(0, 10) : "",
		avatarUrl: r.avatarUrl,
		avatarFallback: r.avatarFallback,
		authorSlug: r.authorSlug,
		curated: curatedSet.has(r.slug) && r.kind !== "client",
	}));

	return new Response(
		JSON.stringify({
			ok: res.fromDb,
			total: res.total,
			page: res.page,
			pages: res.pages,
			pageSize: res.pageSize,
			sort: res.sort,
			q,
			cat,
			l0,
			kind,
			rows,
		}),
		{
			status: 200,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "public, max-age=15, stale-while-revalidate=45",
				"X-Robots-Tag": "noindex",
			},
		},
	);
};
