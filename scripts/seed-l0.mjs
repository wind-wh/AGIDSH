#!/usr/bin/env node
/**
 * seed-l0.mjs — TRACE-DSH L0 体检结果 → 校验 → SQLite ec_l0_results（整表原子替换，幂等）。
 * 用法：
 *   node scripts/seed-l0.mjs --schema-only
 *   node scripts/seed-l0.mjs --file seed/l0/l0-results.json
 * 选项：--db <path>  --file <path>  --schema-only  --allow-unknown
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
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
const FILE = path.resolve(process.cwd(), opt("--file") || "seed/l0/l0-results.json");
const VERDICTS = new Set(["pass", "warn", "risk", "unchecked"]);

function die(msg) {
  console.error("✗ " + msg);
  process.exit(1);
}

if (!fs.existsSync(DB_PATH)) die(`DB 不存在：${DB_PATH}`);
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA busy_timeout = 4000;");
const schema = fs.readFileSync(path.join(process.cwd(), "src", "lib", "l0", "schema.sql"), "utf8");
if (SCHEMA_ONLY) {
  db.exec(schema);
  console.log("✓ L0 schema ready (CREATE TABLE/INDEX IF NOT EXISTS)");
  process.exit(0);
}

if (!fs.existsSync(FILE)) die(`L0 结果文件不存在：${FILE}`);
let data;
try {
  const raw = fs.readFileSync(FILE);
  const text = FILE.endsWith(".gz") ? zlib.gunzipSync(raw).toString("utf8") : raw.toString("utf8");
  data = JSON.parse(text);
} catch (e) {
  die(`JSON 解析失败：${e.message}`);
}
if (!data || !Array.isArray(data.plugins) || !data.plugins.length) die("缺少 plugins 数组");
if (!VERDICTS.has(data.finalCounts ? Object.keys(data.finalCounts)[0] : "pass")) {
  // 仅软校验，继续
}

const snapshot = data.generatedAt || new Date().toISOString();
const now = new Date().toISOString();
const seen = new Set();
const rows = [];
const unknown = [];
const existsStmt = db.prepare(
  "SELECT 1 AS ok FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND slug = ? AND deleted_at IS NULL LIMIT 1",
);
const errors = [];
for (const p of data.plugins) {
  const slug = p && typeof p.slug === "string" ? p.slug.trim() : "";
  if (!slug) {
    errors.push("存在缺少 slug 的条目");
    continue;
  }
  if (seen.has(slug)) {
    errors.push(`slug 重复：${slug}`);
    continue;
  }
  seen.add(slug);
  const fv = p.finalVerdict || p.verdict || "unchecked";
  if (!VERDICTS.has(fv)) {
    errors.push(`${slug}: finalVerdict 非法 ${fv}`);
    continue;
  }
  if (!ALLOW_UNKNOWN && !existsStmt.get(slug)) unknown.push(slug);
  const reasons = Array.isArray(p.reasons)
    ? p.reasons.map((r) => ({
        code: r.code || "",
        label: r.label || "",
        level: r.level || "warn",
        hits: Number(r.hits || 0),
        evidence: (Array.isArray(r.evidence) ? r.evidence : []).slice(0, 2).map((e) => ({
          file: String(e.file || "").slice(0, 240),
          line: Number(e.line || 0),
          snippet: String(e.snippet || "").slice(0, 240),
        })),
      }))
    : [];
  const ai = p.aiReview && typeof p.aiReview === "object" ? p.aiReview : null;
  const man = p.manualReview && typeof p.manualReview === "object" ? p.manualReview : null;
  rows.push({
    plugin_ref: slug,
    repo: p.repo || "",
    title: p.title || "",
    stars: Number(p.stars || 0),
    categories_json: JSON.stringify(Array.isArray(p.categories) ? p.categories : []),
    license: p.license || "",
    archived: p.archived ? 1 : 0,
    verdict: p.verdict || fv,
    final_verdict: fv,
    coverage: p.coverage || "none",
    ai_verdict: ai?.verdict || null,
    ai_confidence: ai && ai.confidence != null ? Number(ai.confidence) : null,
    ai_reason: ai?.reason || null,
    ai_advice: ai?.advice || null,
    manual_verdict: man?.verdict || null,
    manual_note: man?.note || null,
    reasons_json: JSON.stringify(reasons),
    capabilities_json: JSON.stringify(p.capabilities || {}),
    domains_json: JSON.stringify((p.domains || []).slice(0, 8)),
    notes_json: JSON.stringify((p.notes || []).slice(0, 8)),
    scanned_files: Number(p.scannedFiles || 0),
    candidate_files: Number(p.candidateFiles || 0),
    scanned_bytes: Number(p.scannedBytes || 0),
    blob_count: Number(p.blobCount || 0),
    tree_sha: p.treeSha || "",
    pushed_at: p.pushedAt || "",
    last_push: p.lastPush || "",
    snapshot_at: snapshot,
    updated_at: now,
  });
}
if (errors.length) {
  for (const e of errors.slice(0, 20)) console.error("✗ " + e);
  die(`校验失败：${errors.length} 个错误，整批不写入`);
}
if (unknown.length && !ALLOW_UNKNOWN) {
  for (const s of unknown.slice(0, 10)) console.error(`✗ 插件不存在于 ec_plugins：${s}`);
  die(`有 ${unknown.length} 个 slug 不存在于 ec_plugins（如为站外数据请加 --allow-unknown）`);
}

const cols = [
  "plugin_ref", "repo", "title", "stars", "categories_json", "license", "archived",
  "verdict", "final_verdict", "coverage",
  "ai_verdict", "ai_confidence", "ai_reason", "ai_advice",
  "manual_verdict", "manual_note",
  "reasons_json", "capabilities_json", "domains_json", "notes_json",
  "scanned_files", "candidate_files", "scanned_bytes", "blob_count",
  "tree_sha", "pushed_at", "last_push", "snapshot_at", "updated_at",
];
let prev = 0;
try {
  db.exec(schema);
  prev = Number(db.prepare("SELECT COUNT(*) AS c FROM ec_l0_results").get()?.c || 0);
  db.exec("BEGIN");
  db.exec("DELETE FROM ec_l0_results");
  const ins = db.prepare(
    `INSERT INTO ec_l0_results (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`,
  );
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
for (const r of rows) hist[r.final_verdict] = (hist[r.final_verdict] || 0) + 1;
console.log(`✓ seed:l0 完成：${rows.length} 条（原 ${prev} 条已整表替换）· snapshot=${snapshot}`);
console.log(`  结论分布：${JSON.stringify(hist)}`);
