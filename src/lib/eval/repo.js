/**
 * TRACE-DSH 评测读路径（唯一入口，只读）。缺表 / 坏数据 / DB 异常一律降级为 null，
 * 绝不让评测数据把插件详情页带成 500。
 */
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import { computeScores, DIMS } from "./score.js";

function dbPath() {
  const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean);
  for (const c of cands) {
    try {
      if (fs.existsSync(c)) return c;
    } catch {}
  }
  return path.join(process.cwd(), "data.db");
}

function parseJson(s, fallback) {
  if (s == null || s === "") return fallback;
  if (typeof s === "object") return s;
  try {
    return JSON.parse(s);
  } catch {
    return fallback;
  }
}

function rowToReport(row) {
  if (!row) return null;
  const gate = parseJson(row.gate_json, null) || {};
  const dimsRaw = parseJson(row.dimensions_json, null);
  if (!dimsRaw || typeof dimsRaw !== "object") return null;

  // 只保留 5 个已知维度，防止脏数据
  const dimensions = {};
  for (const d of DIMS) dimensions[d] = dimsRaw[d] || { items: {} };

  const report = {
    evalCode: row.eval_code,
    pluginRef: row.plugin_ref,
    pluginName: row.plugin_name,
    repo: row.repo || "",
    npm: row.npm || "",
    author: row.author || "",
    license: row.license || "",
    versionEvaluated: row.version_evaluated,
    commit: row.commit_sha || "",
    level: row.level,
    method: row.method || "TRACE-DSH v1.0",
    evaluatedAt: row.evaluated_at,
    recheckDue: row.recheck_due || "",
    dshVersion: row.dsh_version,
    environment: row.environment || "",
    evaluators: parseJson(row.evaluators, []),
    isDemo: !!row.is_demo,
    status: row.status,
    gateResult: row.gate_result || "pass",
    gate: {
      items: Array.isArray(gate.items) ? gate.items : [],
      cap: gate.cap != null ? gate.cap : row.cap ?? null,
      gateCode: gate.gateCode || row.gate_code || null,
      note: gate.note || "",
    },
    dimensions,
    summary: row.summary || "",
    userSummary: row.user_summary || "",
    pros: parseJson(row.pros_json, []),
    cons: parseJson(row.cons_json, []),
    fitFor: parseJson(row.fit_for_json, []),
    notFitFor: parseJson(row.not_fit_for_json, []),
    advice: row.advice || "",
    alternatives: parseJson(row.alternatives_json, []),
    conclusion: parseJson(row.conclusion_json, null),
    tests: parseJson(row.tests_json, []),
    publishedAt: row.published_at || null,
    updatedAt: row.updated_at || null,
  };

  const sc = computeScores(report);
  report.scores = sc.dims;
  report.total = sc.total;
  report.rawTotal = sc.rawTotal;
  report.stars = sc.stars;
  report.capped = sc.capped;
  report.cap = sc.cap;
  // 风险/不可用不允许带分数（防御性清零）
  if (report.gateResult === "risk" || report.gateResult === "unavailable") {
    report.total = null;
    report.stars = null;
    report.capped = false;
    report.scores = null;
  }
  return report;
}

function withDb(fn) {
  let db = null;
  try {
    db = new DatabaseSync(dbPath(), { readOnly: true });
    return fn(db);
  } catch {
    return null;
  } finally {
    try {
      if (db) db.close();
    } catch {}
  }
}

/** 某插件的已发布报告（is_demo=0），含 versions（同 ref ≥2 条时前端才渲染） */
export function getPublishedByRef(ref) {
  if (!ref || typeof ref !== "string") return null;
  return withDb((db) => {
    const rows = db
      .prepare(
        `SELECT * FROM ec_eval_reports
         WHERE plugin_ref = ? AND status = 'published' AND is_demo = 0 AND deleted_at IS NULL
         ORDER BY evaluated_at DESC, id DESC`,
      )
      .all(ref);
    if (!rows || !rows.length) return null;
    const latest = rowToReport(rows[0]);
    if (!latest) return null;
    if (rows.length >= 2) {
      latest.versions = rows.slice(0, 8).map((r) => {
        const rep = rowToReport(r);
        return {
          evalCode: r.eval_code,
          version: r.version_evaluated,
          evaluatedAt: r.evaluated_at,
          total: rep ? rep.total : null,
          stars: rep ? rep.stars : null,
          note: (r.user_summary || r.summary || "").slice(0, 60),
        };
      });
    }
    return latest;
  });
}

/** 首页三榜批量取徽章：Map<slug, {total, stars}> */
export function getLatestForRefs(refs) {
  const map = new Map();
  const list = Array.from(new Set((refs || []).filter(Boolean)));
  if (!list.length) return map;
  return (
    withDb((db) => {
      const ph = list.map(() => "?").join(",");
      const rows = db
        .prepare(
          `SELECT * FROM ec_eval_reports
           WHERE plugin_ref IN (${ph}) AND status = 'published' AND is_demo = 0 AND deleted_at IS NULL
           ORDER BY evaluated_at DESC, id DESC`,
        )
        .all(...list);
      for (const r of rows) {
        if (map.has(r.plugin_ref)) continue;
        const rep = rowToReport(r);
        if (rep && rep.total != null && rep.stars != null) map.set(r.plugin_ref, { total: rep.total, stars: rep.stars, evalCode: rep.evalCode, version: rep.versionEvaluated || "" });
      }
      return map;
    }) || map
  );
}

/** 独立评测页用：按 eval_code 取已发布（含 demo，路由自行决定展示） */
export function getPublishedByCode(code) {
  if (!code || typeof code !== "string") return null;
  return withDb((db) => {
    const row = db
      .prepare(`SELECT * FROM ec_eval_reports WHERE eval_code = ? AND status = 'published' AND deleted_at IS NULL LIMIT 1`)
      .get(code);
    return rowToReport(row);
  });
}

/** /evaluation 索引用：全部已发布真实报告（新→旧，最多 limit 条；缺表返回 []） */
export function getPublishedList(limit = 60) {
  const n = Math.max(1, Math.min(200, Number(limit) || 60));
  return (
    withDb((db) => {
      const rows = db
        .prepare(
          `SELECT * FROM ec_eval_reports
           WHERE status = 'published' AND is_demo = 0 AND deleted_at IS NULL
           ORDER BY evaluated_at DESC, id DESC LIMIT ?`,
        )
        .all(n);
      return rows.map((r) => rowToReport(r)).filter(Boolean);
    }) || []
  );
}

/** sitemap 用：已发布且非 demo 的 eval_code 列表 */
export function getPublishedCodes() {
  return (
    withDb((db) =>
      db
        .prepare(`SELECT eval_code FROM ec_eval_reports WHERE status = 'published' AND is_demo = 0 AND deleted_at IS NULL ORDER BY evaluated_at DESC`)
        .all()
        .map((r) => r.eval_code),
    ) || []
  );
}

/** seed 校验用：真实插件 slug 是否存在（zh-CN 已发布） */
export function pluginExists(slug) {
	if (!slug) return false;
	return (
		withDb((db) => {
			const row = db
				.prepare(`SELECT 1 AS ok FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND slug = ? AND deleted_at IS NULL LIMIT 1`)
				.get(slug);
			return !!row;
		}) || false
	);
}

let _cohortCache = null; // { at, data }
/** R-05 可比性提示：已发布真实评测按 dsh_version 的分布（60s 缓存；无表返回空） */
export function getVersionCohort() {
	const now = Date.now();
	if (_cohortCache && now - _cohortCache.at < 60_000) return _cohortCache.data;
	const data =
		withDb((db) => {
			const rows = db
				.prepare(
					`SELECT COALESCE(dsh_version, '') AS v, COUNT(*) AS n FROM ec_eval_reports
					 WHERE status = 'published' AND is_demo = 0 AND deleted_at IS NULL GROUP BY dsh_version`,
				)
				.all();
			return { total: rows.reduce((s, r) => s + r.n, 0), byVersion: rows.map((r) => ({ version: r.v, count: r.n })) };
		}) || { total: 0, byVersion: [] };
	_cohortCache = { at: now, data };
	return data;
}
