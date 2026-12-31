/**
 * TRACE-DSH L0 安全体检读路径（只读）。缺表 / 坏数据 / DB 异常一律降级为 null / 空，
 * 绝不让 L0 数据把插件详情页带成 500。
 */
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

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

function rowToL0(row) {
  if (!row) return null;
  const reasons = parseJson(row.reasons_json, []);
  const aiReview = row.ai_verdict
    ? {
        verdict: row.ai_verdict,
        confidence: row.ai_confidence,
        reason: row.ai_reason || "",
        advice: row.ai_advice || "",
      }
    : null;
  const manualReview = row.manual_verdict
    ? { verdict: row.manual_verdict, note: row.manual_note || "" }
    : null;
  return {
    slug: row.plugin_ref,
    repo: row.repo || "",
    title: row.title || "",
    stars: Number(row.stars || 0),
    categories: parseJson(row.categories_json, []),
    license: row.license || "",
    archived: !!row.archived,
    staticVerdict: row.verdict,
    verdict: row.final_verdict,
    coverage: row.coverage || "none",
    aiReview,
    manualReview,
    reasons: Array.isArray(reasons) ? reasons : [],
    capabilities: parseJson(row.capabilities_json, {}),
    domains: parseJson(row.domains_json, []),
    notes: parseJson(row.notes_json, []),
    scannedFiles: Number(row.scanned_files || 0),
    candidateFiles: Number(row.candidate_files || 0),
    scannedBytes: Number(row.scanned_bytes || 0),
    blobCount: Number(row.blob_count || 0),
    treeSha: row.tree_sha || "",
    pushedAt: row.pushed_at || "",
    lastPush: row.last_push || "",
    snapshotAt: row.snapshot_at || "",
  };
}

/** 单个插件的 L0 结论 */
export function getL0Result(slug) {
  if (!slug || typeof slug !== "string") return null;
  return withDb((db) => {
    const row = db.prepare("SELECT * FROM ec_l0_results WHERE plugin_ref = ? LIMIT 1").get(slug);
    return rowToL0(row);
  });
}

/** 列表页批量取徽章：Map<slug, {verdict, coverage}> */
export function getL0ForRefs(refs) {
  const map = new Map();
  const list = Array.from(new Set((refs || []).filter(Boolean)));
  if (!list.length) return map;
  return (
    withDb((db) => {
      const ph = list.map(() => "?").join(",");
      const rows = db
        .prepare(`SELECT plugin_ref, final_verdict, coverage FROM ec_l0_results WHERE plugin_ref IN (${ph})`)
        .all(...list);
      for (const r of rows) map.set(r.plugin_ref, { verdict: r.final_verdict, coverage: r.coverage || "none" });
      return map;
    }) || map
  );
}

const VERDICTS = new Set(["pass", "warn", "risk", "unchecked"]);
const VALID_SORTS = {
  stars: "stars DESC, plugin_ref ASC",
  risk: "CASE final_verdict WHEN 'risk' THEN 0 WHEN 'warn' THEN 1 WHEN 'unchecked' THEN 2 ELSE 3 END, stars DESC, plugin_ref ASC",
  scanned: "scanned_files DESC, stars DESC",
};

/** L0 总览页列表（服务端筛选 + 分页）。缺表时返回空结果。 */
function computeQueryL0(opts = {}) {
  const verdict = VERDICTS.has(opts.verdict) ? opts.verdict : "";
  const category = typeof opts.category === "string" ? opts.category.trim() : "";
  const q = typeof opts.q === "string" ? opts.q.trim().slice(0, 80) : "";
  const sort = VALID_SORTS[opts.sort] ? opts.sort : "stars";
  const perPage = Math.min(100, Math.max(10, Number(opts.perPage) || 40));
  const page = Math.max(1, Number(opts.page) || 1);
  const empty = { rows: [], total: 0, page, perPage, pages: 1 };
  const res = withDb((db) => {
    const where = [];
    const params = [];
    if (verdict) {
      where.push("final_verdict = ?");
      params.push(verdict);
    }
    if (category) {
      where.push("categories_json LIKE ? ESCAPE '\\'");
      params.push(`%"${category.replace(/[\\%_]/g, "\\$&")}"%`);
    }
    if (q) {
      const like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
      where.push("(plugin_ref LIKE ? ESCAPE '\\' OR repo LIKE ? ESCAPE '\\' OR title LIKE ? ESCAPE '\\')");
      params.push(like, like, like);
    }
    const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const total = Number(db.prepare(`SELECT COUNT(*) AS c FROM ec_l0_results ${w}`).get(...params)?.c || 0);
    const pages = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(page, pages);
    const rows = db
      .prepare(
        `SELECT plugin_ref, repo, title, stars, categories_json, final_verdict, verdict, coverage, ai_verdict, ai_reason, reasons_json, scanned_files, candidate_files
         FROM ec_l0_results ${w} ORDER BY ${VALID_SORTS[sort]} LIMIT ? OFFSET ?`,
      )
      .all(...params, perPage, (safePage - 1) * perPage);
    return {
      rows: rows.map((r) => ({
        slug: r.plugin_ref,
        repo: r.repo || "",
        title: r.title || "",
        stars: Number(r.stars || 0),
        categories: parseJson(r.categories_json, []),
        verdict: r.final_verdict,
        staticVerdict: r.verdict,
        coverage: r.coverage || "none",
        aiVerdict: r.ai_verdict || "",
        aiReason: r.ai_reason || "",
        reasons: parseJson(r.reasons_json, []).filter((x) => x && x.level !== "info"),
        scannedFiles: Number(r.scanned_files || 0),
        candidateFiles: Number(r.candidate_files || 0),
      })),
      total,
      page: safePage,
      perPage,
      pages,
    };
  });
  return res || empty;
}

/** L0 全站计数（兼容缺表） */
function computeL0Counts() {
  const empty = { total: 0, pass: 0, warn: 0, risk: 0, unchecked: 0, full: 0, sampled: 0, none: 0, latestUpdatedAt: "" };
  return (
    withDb((db) => {
      const rows = db.prepare("SELECT final_verdict AS v, coverage AS c, COUNT(*) AS n FROM ec_l0_results GROUP BY final_verdict, coverage").all();
      const out = { ...empty };
      for (const r of rows) {
        const n = Number(r.n || 0);
        out.total += n;
        if (r.v in out) out[r.v] += n;
        if (r.c in out) out[r.c] += n;
      }
      try {
        const latest = db.prepare("SELECT MAX(updated_at) AS m FROM ec_l0_results").get();
        out.latestUpdatedAt = latest?.m || "";
      } catch {}
      return out;
    }) || empty
  );
}

/** L0 总览页分类矩阵（实时聚合 ec_l0_results；多分类分别计数）。 */
function computeL0Matrix() {
  return (
    withDb((db) => {
      const rows = db.prepare("SELECT categories_json, final_verdict FROM ec_l0_results").all();
      const map = new Map();
      for (const r of rows) {
        const cats = parseJson(r.categories_json, []);
        if (!Array.isArray(cats)) continue;
        for (const key of cats) {
          if (!key) continue;
          let rec = map.get(key);
          if (!rec) {
            rec = { key, total: 0, selected: 0, pass: 0, warn: 0, risk: 0, unchecked: 0 };
            map.set(key, rec);
          }
          rec.total++;
          rec.selected++;
          if (r.final_verdict in rec) rec[r.final_verdict]++;
        }
      }
      return [...map.values()];
    }) || []
  );
}

/** 注意/风险原因频次（实时聚合 reasons_json，排除 info 级）。 */
function computeL0ReasonFrequency() {
  return (
    withDb((db) => {
      const rows = db.prepare("SELECT reasons_json FROM ec_l0_results").all();
      const map = new Map();
      for (const r of rows) {
        const list = parseJson(r.reasons_json, []);
        if (!Array.isArray(list)) continue;
        const seen = new Set();
        for (const it of list) {
          if (!it || it.level === "info") continue;
          const code = it.code || it.label || "";
          if (!code) continue;
          let rec = map.get(code);
          if (!rec) {
            rec = { code, label: it.label || code, level: it.level || "warn", repos: 0, hits: 0 };
            map.set(code, rec);
          }
          if (it.level === "risk") rec.level = "risk";
          if (!seen.has(code)) {
            rec.repos++;
            seen.add(code);
          }
          rec.hits += Number(it.hits || 1);
        }
      }
      return [...map.values()].sort((a, b) => b.repos - a.repos || b.hits - a.hits);
    }) || []
  );
}

/** 高危风险清单（实时读取 final_verdict = risk 的记录）。 */
function computeL0RiskList() {
  return (
    withDb((db) => {
      const rows = db
        .prepare(
          "SELECT plugin_ref, repo, title, stars, reasons_json, ai_verdict, ai_reason, ai_advice, manual_verdict, manual_note FROM ec_l0_results WHERE final_verdict = 'risk' ORDER BY stars DESC, plugin_ref ASC",
        )
        .all();
      return rows.map((r) => ({
        slug: r.plugin_ref,
        repo: r.repo || "",
        title: r.title || "",
        stars: Number(r.stars || 0),
        reasons: parseJson(r.reasons_json, []).filter((x) => x && x.level !== "info"),
        aiReview: r.ai_verdict ? { verdict: r.ai_verdict, reason: r.ai_reason || "", advice: r.ai_advice || "" } : null,
        manualReview: r.manual_verdict ? { verdict: r.manual_verdict, note: r.manual_note || "" } : null,
      }));
    }) || []
  );
}


/**
 * /l0/ 读路径进程内缓存（V1.65.7）：
 * 矩阵/频次/计数/高危清单原本每次请求都全表聚合 11k 行并逐行 JSON.parse，
 * 单次 /l0/ 响应约 1–1.5s；轮询爬虫并发时拖垮 Node。
 * 这里对聚合与筛选结果做 120 秒 TTL + LRU 300 条的进程内缓存，数据每日更新，TTL 足够短。
 */
const __l0Cache = new Map();
const __L0_TTL_MS = 120 * 1000;
const __L0_MAX = 300;

function __l0Memo(key, fn) {
  const now = Date.now();
  const hit = __l0Cache.get(key);
  if (hit && hit.expires > now) {
    __l0Cache.delete(key);
    __l0Cache.set(key, hit);
    return hit.value;
  }
  const value = fn();
  __l0Cache.set(key, { value, expires: now + __L0_TTL_MS });
  while (__l0Cache.size > __L0_MAX) {
    const oldest = __l0Cache.keys().next().value;
    __l0Cache.delete(oldest);
  }
  return value;
}

export function getL0Counts() {
  return __l0Memo("counts", computeL0Counts);
}

export function getL0Matrix() {
  return __l0Memo("matrix", computeL0Matrix);
}

export function getL0ReasonFrequency() {
  return __l0Memo("reasonFrequency", computeL0ReasonFrequency);
}

export function getL0RiskList() {
  return __l0Memo("riskList", computeL0RiskList);
}

export function queryL0(opts = {}) {
  const key = [
    "query",
    String(opts.verdict || ""),
    String(opts.category || ""),
    String(opts.q || ""),
    String(opts.sort || ""),
    String(opts.perPage || ""),
    String(opts.page || ""),
  ].join("\u0001");
  return __l0Memo(key, () => computeQueryL0(opts));
}
