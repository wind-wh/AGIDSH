#!/usr/bin/env node
/**
 * seed-l0plus.mjs — TRACE-DSH L0+ 动态观测（路线 A）结果 → 校验 → SQLite ec_l0plus_results（整表原子替换，幂等）。
 * 用法：
 *   node scripts/seed-l0plus.mjs --schema-only
 *   node scripts/seed-l0plus.mjs --file seed/l0plus/l0plus-results.json
 *   node scripts/seed-l0plus.mjs --file seed/l0plus/l0plus-results.json --publish
 * 选项：--db <path>  --file <path>  --schema-only  --publish  --allow-unknown
 * 说明：--publish 仅表示「本次为非 dry-run 的正式写入」（与 seed:eval --publish 同语义）；本脚本总是写库。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : null;
};
const SCHEMA_ONLY = has("--schema-only");
const ALLOW_UNKNOWN = has("--allow-unknown");
const DB_PATH = opt("--db") || process.env.EMDASH_DB_PATH || path.join(process.cwd(), "data.db");
const FILE = path.resolve(process.cwd(), opt("--file") || "seed/l0plus/l0plus-results.json");
const VERDICTS = new Set(["ok", "partial", "blocked", "unchecked"]);

function die(msg) {
  console.error("✗ " + msg);
  process.exit(1);
}

if (!fs.existsSync(DB_PATH)) die(`DB 不存在：${DB_PATH}`);
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA busy_timeout = 8000;");
const schema = fs.readFileSync(path.join(process.cwd(), "src", "lib", "l0plus", "schema.sql"), "utf8");
if (SCHEMA_ONLY) {
  db.exec(schema);
  console.log("✓ L0+ schema ready (CREATE TABLE/INDEX IF NOT EXISTS)");
  process.exit(0);
}

if (!fs.existsSync(FILE)) die(`L0+ 结果文件不存在：${FILE}`);
let data;
try {
  data = JSON.parse(fs.readFileSync(FILE, "utf8"));
} catch (e) {
  die(`JSON 解析失败：${e.message}`);
}
if (!data || !Array.isArray(data.results) || !data.results.length) die("缺少 results 数组");

const snapshot = data.generatedAt || new Date().toISOString();
const now = new Date().toISOString();
const seen = new Set();
const errors = [];
const unknown = [];
const rows = [];

const pluginStmt = db.prepare(
  "SELECT slug, repo, title, stars, categories FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL AND slug = ? LIMIT 1",
);
let l0Stmt = null;
try {
  l0Stmt = db.prepare("SELECT final_verdict FROM ec_l0_results WHERE plugin_ref = ? LIMIT 1");
} catch {}

for (const r of data.results) {
  const slug = r && typeof r.pluginRef === "string" ? r.pluginRef.trim() : "";
  if (!slug) {
    errors.push("存在缺少 pluginRef 的条目");
    continue;
  }
  if (seen.has(slug)) {
    errors.push(`pluginRef 重复：${slug}`);
    continue;
  }
  seen.add(slug);
  const verdict = r.verdict;
  if (!VERDICTS.has(verdict)) {
    errors.push(`${slug}: verdict 非法 ${verdict}`);
    continue;
  }
  if (!r.install && verdict !== "unchecked") {
    errors.push(`${slug}: verdict=${verdict} 但缺少 install 事实`);
    continue;
  }
  const meta = pluginStmt.get(slug);
  if (!meta && !ALLOW_UNKNOWN) unknown.push(slug);
  let l0Verdict = "";
  try {
    l0Verdict = l0Stmt?.get(slug)?.final_verdict || "";
  } catch {}
  const payload = r.payload || {};
  const cli = r.cli || {};
  const dshMount = r.dshMount || {};
  const probe = {
    install: r.install || null,
    payload: payload || null,
    cli: cli || null,
    dshMount: dshMount || null,
    footprint: r.footprint || null,
    sandbox: r.sandbox || null,
    errorCode: r.errorCode || "",
    errorNote: r.errorNote || "",
    sandboxExit: r.sandboxExit || null,
  };
  const payloadJson = JSON.stringify(probe);
  if (payloadJson.length > 60000) errors.push(`${slug}: payload_json 过大（${payloadJson.length}B）`);
  rows.push({
    plugin_ref: slug,
    repo: meta?.repo || r.repo || "",
    title: meta?.title || r.title || "",
    stars: Number(meta?.stars ?? r.stars ?? 0),
    categories_json: meta?.categories || "[]",
    npm_pkg: r.npm || "",
    npm_version: r.npmVersion || "",
    verdict,
    probed_at: r.finishedAt || r.probedAt || "",
    snapshot_at: snapshot,
    registry: r.registryUsed || "",
    install_ok: r.install?.ok ? 1 : 0,
    install_ms: Number(r.install?.ms || 0),
    legacy_peer_deps: r.install?.legacyPeerDeps ? 1 : 0,
    pkg_bytes: Number(payload.bytes || 0),
    pkg_files: Number(payload.files || 0),
    deps_count: Number(payload.deps || 0),
    lifecycle_json: JSON.stringify(payload.lifecycleScripts || []),
    bins_json: JSON.stringify((payload.bins || []).map((b) => ({ name: b.name, path: b.path }))),
    cli_ok: Number(cli.okCount || 0),
    cli_bins: Number((payload.bins || []).length),
    dsh_mount_ok: dshMount.ok ? 1 : 0,
    dsh_mount_note: String(dshMount.note || "").slice(0, 220),
    total_ms: Number(r.totalMs || r.sandboxExit?.ms || 0),
    l0_verdict: l0Verdict,
    error_code: r.errorCode || "",
    error_note: String(r.errorNote || "").slice(0, 300),
    payload_json: payloadJson,
    updated_at: now,
  });
}
if (errors.length) {
  for (const e of errors.slice(0, 20)) console.error("✗ " + e);
  die(`校验失败：${errors.length} 个错误，整批不写入`);
}
if (unknown.length && !ALLOW_UNKNOWN) {
  for (const s of unknown.slice(0, 10)) console.error(`✗ 插件不存在于 ec_plugins：${s}`);
  die(`有 ${unknown.length} 个 slug 不存在于 ec_plugins（站外数据请加 --allow-unknown）`);
}

const cols = [
  "plugin_ref", "repo", "title", "stars", "categories_json",
  "npm_pkg", "npm_version", "verdict", "probed_at", "snapshot_at", "registry",
  "install_ok", "install_ms", "legacy_peer_deps",
  "pkg_bytes", "pkg_files", "deps_count", "lifecycle_json", "bins_json",
  "cli_ok", "cli_bins", "dsh_mount_ok", "dsh_mount_note", "total_ms",
  "l0_verdict", "error_code", "error_note", "payload_json", "updated_at",
];
let prev = 0;
try {
  db.exec(schema);
  prev = Number(db.prepare("SELECT COUNT(*) AS c FROM ec_l0plus_results").get()?.c || 0);
  db.exec("BEGIN");
  db.exec("DELETE FROM ec_l0plus_results");
  const ins = db.prepare(`INSERT INTO ec_l0plus_results (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`);
  for (const r of rows) ins.run(...cols.map((c) => r[c]));
  db.exec("COMMIT");
} catch (e) {
  try {
    db.exec("ROLLBACK");
  } catch {}
  die("写库失败，已回滚：" + e.message);
} finally {
  try {
    db.close();
  } catch {}
}

const hist = {};
for (const r of rows) hist[r.verdict] = (hist[r.verdict] || 0) + 1;
console.log(`✓ seed:l0plus 完成：${rows.length} 条（原 ${prev} 条已整表替换）· snapshot=${snapshot}`);
console.log(`  结论分布：${JSON.stringify(hist)}`);