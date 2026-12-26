/**
 * TRACE-DSH L0+ 动态观测读路径（只读）。缺表 / 坏数据 / DB 异常一律降级为 null / 空，
 * 绝不让 L0+ 数据把插件详情页或总览页带成 500。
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

function rowToL0Plus(row) {
  if (!row) return null;
  return {
    slug: row.plugin_ref,
    repo: row.repo || "",
    title: row.title || "",
    stars: Number(row.stars || 0),
    categories: parseJson(row.categories_json, []),
    npm: row.npm_pkg || "",
    npmVersion: row.npm_version || "",
    verdict: row.verdict || "unchecked",
    probedAt: row.probed_at || "",
    snapshotAt: row.snapshot_at || "",
    registry: row.registry || "",
    installOk: !!row.install_ok,
    installMs: Number(row.install_ms || 0),
    legacyPeerDeps: !!row.legacy_peer_deps,
    pkgBytes: Number(row.pkg_bytes || 0),
    pkgFiles: Number(row.pkg_files || 0),
    depsCount: Number(row.deps_count || 0),
    lifecycle: parseJson(row.lifecycle_json, []),
    bins: parseJson(row.bins_json, []),
    cliOk: Number(row.cli_ok || 0),
    cliBins: Number(row.cli_bins || 0),
    dshMountOk: !!row.dsh_mount_ok,
    dshMountNote: row.dsh_mount_note || "",
    totalMs: Number(row.total_ms || 0),
    l0Verdict: row.l0_verdict || "",
    errorCode: row.error_code || "",
    errorNote: row.error_note || "",
    probe: parseJson(row.payload_json, null),
  };
}

/** 单个插件的 L0+ 动态观测结果 */
export function getL0PlusResult(slug) {
  if (!slug || typeof slug !== "string") return null;
  return withDb((db) => {
    const row = db.prepare("SELECT * FROM ec_l0plus_results WHERE plugin_ref = ? LIMIT 1").get(slug);
    return rowToL0Plus(row);
  });
}

/** 列表批量取标签：Map<slug, {verdict, npmVersion}> */
export function getL0PlusForRefs(refs) {
  const map = new Map();
  const list = Array.from(new Set((refs || []).filter(Boolean)));
  if (!list.length) return map;
  return (
    withDb((db) => {
      const ph = list.map(() => "?").join(",");
      const rows = db
        .prepare(`SELECT plugin_ref, verdict, npm_version FROM ec_l0plus_results WHERE plugin_ref IN (${ph})`)
        .all(...list);
      for (const r of rows) map.set(r.plugin_ref, { verdict: r.verdict, npmVersion: r.npm_version || "" });
      return map;
    }) || map
  );
}

const VERDICTS = new Set(["ok", "partial", "blocked", "unchecked"]);
const VALID_SORTS = {
  stars: "stars DESC, plugin_ref ASC",
  verdict:
    "CASE verdict WHEN 'blocked' THEN 0 WHEN 'partial' THEN 1 WHEN 'unchecked' THEN 2 ELSE 3 END, stars DESC, plugin_ref ASC",
  size: "pkg_bytes DESC, stars DESC, plugin_ref ASC",
  probed: "probed_at DESC, plugin_ref ASC",
};

/** L0+ 总览页列表（服务端筛选 + 分页；数据量为特需小批量，一次取回后在内存过滤）。 */
export function queryL0Plus(opts = {}) {
  const verdict = VERDICTS.has(opts.verdict) ? opts.verdict : "";
  const q = typeof opts.q === "string" ? opts.q.trim().slice(0, 80).toLowerCase() : "";
  const sort = VALID_SORTS[opts.sort] ? opts.sort : "stars";
  const perPage = Math.min(100, Math.max(10, Number(opts.perPage) || 40));
  const page = Math.max(1, Number(opts.page) || 1);
  const empty = { rows: [], total: 0, page, perPage, pages: 1 };
  const all = withDb((db) => {
    const rows = db.prepare(`SELECT * FROM ec_l0plus_results ORDER BY ${VALID_SORTS[sort]}`).all();
    return rows.map(rowToL0Plus);
  });
  if (!all) return empty;
  const filtered = all.filter((r) => {
    if (verdict && r.verdict !== verdict) return false;
    if (q) {
      const hay = `${r.slug} ${r.repo} ${r.title} ${r.npm}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(page, pages);
  const slice = filtered.slice((safePage - 1) * perPage, safePage * perPage);
  return { rows: slice, total, page: safePage, perPage, pages };
}

/** L0+ 全站计数（兼容缺表） */
export function getL0PlusCounts() {
  const empty = { total: 0, ok: 0, partial: 0, blocked: 0, unchecked: 0, latestProbedAt: "" };
  return (
    withDb((db) => {
      const rows = db.prepare("SELECT verdict AS v, COUNT(*) AS n FROM ec_l0plus_results GROUP BY verdict").all();
      const out = { ...empty };
      for (const r of rows) {
        const n = Number(r.n || 0);
        out.total += n;
        if (r.v in out) out[r.v] += n;
      }
      try {
        out.latestProbedAt = db.prepare("SELECT MAX(probed_at) AS m FROM ec_l0plus_results").get()?.m || "";
      } catch {}
      return out;
    }) || empty
  );
}