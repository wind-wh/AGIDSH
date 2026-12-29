/**
 * 小深蓝 · 工具层（全能助手 P1，白名单、纯本地只读、不访问外网）
 *
 * 确定性工具（由意图路由调用，结果与多源检索合并）：
 *   toolLookupTrouble       查报错速查（按错误指纹 / 编号 / 关键词）
 *   toolFindPluginReports   查评测报告（按插件名 / 仓库名）
 *   toolFindRelease         查版本记录（按版本号 / 关键词）
 *   toolFindCategories      查插件类目（按类目名 / slug）
 *   searchPlugins           找插件（复用 retrieveCorpus，plugin 源）
 */
import { ensureCorpusReady, getCorpus, retrieveCorpus, type CorpusDoc, type CorpusHit } from "./engine";

function toHit(d: CorpusDoc, score = 0): CorpusHit {
	return { ...d, ai_score: score || null };
}

function tokenize(q: string): string[] {
	return String(q || "")
		.toLowerCase()
		.split(/[\s,，。.;；!?！？、/\\|()（）【】\[\]"']+/)
		.filter((t) => t.length >= 2);
}

/** 报错速查：按错误指纹 / 条目编号 / 关键词精确匹配 */
export async function toolLookupTrouble(q: string, limit = 3): Promise<CorpusHit[]> {
	await ensureCorpusReady();
	const docs = getCorpus().filter((d) => d.source === "trouble");
	const ql = String(q || "").toLowerCase();
	const toks = tokenize(q);
	const scored = docs
		.map((d) => {
			const m = d.meta || {};
			let sc = 0;
			for (const fp of m.fingerprints || []) {
				if (fp && ql.includes(String(fp).toLowerCase())) sc += 5;
			}
			if (ql.includes(String(d.slug).toLowerCase())) sc += 6;
			for (const t of toks) {
				if (String(d.title).toLowerCase().includes(t)) sc += 2;
				if (String(d.text).toLowerCase().includes(t)) sc += 1;
			}
			return { d, sc };
		})
		.filter((x) => x.sc > 0)
		.sort((a, b) => b.sc - a.sc);
	return scored.slice(0, limit).map((x) => toHit(x.d, x.sc));
}

/** 评测报告：按插件名 / 仓库名精确匹配 */
export async function toolFindPluginReports(q: string, limit = 3): Promise<CorpusHit[]> {
	await ensureCorpusReady();
	const docs = getCorpus().filter((d) => d.source === "report");
	const ql = String(q || "").toLowerCase();
	const toks = tokenize(q);
	const scored = docs
		.map((d) => {
			const m = d.meta || {};
			let sc = 0;
			const plugin = String(m.plugin || "").toLowerCase();
			const repo = String(m.repo || "").toLowerCase();
			if (plugin && ql.includes(plugin)) sc += 5;
			if (repo) {
				const repoName = repo.split("/").pop() || "";
				if (ql.includes(repo) || (repoName && ql.includes(repoName))) sc += 5;
			}
			for (const t of toks) {
				if (String(d.title).toLowerCase().includes(t)) sc += 2;
				if (String(d.text).toLowerCase().includes(t)) sc += 1;
			}
			return { d, sc };
		})
		.filter((x) => x.sc >= 2)
		.sort((a, b) => b.sc - a.sc);
	return scored.slice(0, limit).map((x) => toHit(x.d, x.sc));
}

/** 版本记录：按版本号精确匹配（如 0.3.0-rc.4、1.62） */
export async function toolFindRelease(q: string, limit = 3): Promise<CorpusHit[]> {
	await ensureCorpusReady();
	const docs = getCorpus().filter((d) => d.source === "release");
	const ql = String(q || "").toLowerCase();
	const versions = Array.from(String(q || "").matchAll(/\d+\.\d+(?:\.\d+)?(?:-[a-z0-9.]+)?/gi)).map((m) => m[0].toLowerCase());
	const toks = tokenize(q);
	const scored = docs
		.map((d) => {
			let sc = 0;
			const slug = String(d.slug).toLowerCase();
			for (const v of versions) {
				if (slug === v || slug.startsWith(v)) sc += 6;
			}
			for (const t of toks) {
				if (String(d.title).toLowerCase().includes(t)) sc += 2;
				if (String(d.text).toLowerCase().includes(t)) sc += 1;
			}
			return { d, sc };
		})
		.filter((x) => x.sc > 0)
		.sort((a, b) => b.sc - a.sc);
	return scored.slice(0, limit).map((x) => toHit(x.d, x.sc));
}

/** 插件类目：按类目名 / slug 匹配 */
export async function toolFindCategories(q: string, limit = 2): Promise<CorpusHit[]> {
	await ensureCorpusReady();
	const docs = getCorpus().filter((d) => d.source === "category");
	const ql = String(q || "").toLowerCase();
	const toks = tokenize(q);
	const scored = docs
		.map((d) => {
			const m = d.meta || {};
			let sc = 0;
			if (ql.includes(String(m.slug || "").toLowerCase())) sc += 5;
			if (m.zh && ql.includes(String(m.zh).toLowerCase())) sc += 5;
			if (m.en && ql.includes(String(m.en).toLowerCase())) sc += 4;
			for (const t of toks) {
				if (String(d.text).toLowerCase().includes(t)) sc += 1;
			}
			return { d, sc };
		})
		.filter((x) => x.sc >= 2)
		.sort((a, b) => b.sc - a.sc);
	return scored.slice(0, limit).map((x) => toHit(x.d, x.sc));
}

/** 找插件：复用多源检索引擎的 plugin 源 */
export async function searchPlugins(q: string, limit = 6): Promise<CorpusHit[]> {
	const out = await retrieveCorpus(q, { sources: ["plugin"], finalTopN: limit });
	return out.list;
}

/** 按意图调用白名单工具（白名单 = 仅这四类确定性查询）。 */
export async function runToolsForIntent(intent: string, q: string): Promise<CorpusHit[]> {
	const extra: CorpusHit[] = [];
	try {
		if (intent === "trouble") extra.push(...(await toolLookupTrouble(q, 3)));
		else if (intent === "report") extra.push(...(await toolFindPluginReports(q, 3)));
		else if (intent === "release") extra.push(...(await toolFindRelease(q, 3)));
		else if (intent === "category") extra.push(...(await toolFindCategories(q, 2)));
	} catch {}
	return extra;
}