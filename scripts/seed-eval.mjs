#!/usr/bin/env node
/**
 * seed-eval.mjs — TRACE-DSH 评测 JSON → 校验 → 服务端算分 → SQLite upsert（幂等）。
 * 用法：
 *   node scripts/seed-eval.mjs --schema-only            # 只建表/索引
 *   node scripts/seed-eval.mjs --publish                # 校验 seed/eval/*.json 并发布
 *   node scripts/seed-eval.mjs --file seed/eval/xxx.json --publish
 * 选项：--db <path>  --allow-external  --publish
 * 纪律：任何一份校验失败 → exit 1 且整批零写入；total/stars 一律服务端算，忽略 JSON 入参。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { computeScores, DIMS, ITEMS, METHOD } from "../src/lib/eval/score.js";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : null;
};
const SCHEMA_ONLY = has("--schema-only");
const PUBLISH = has("--publish");
const ALLOW_EXTERNAL = has("--allow-external");
const DB_PATH = opt("--db") || process.env.EMDASH_DB_PATH || path.join(process.cwd(), "data.db");
const SEED_DIR = path.join(process.cwd(), "seed", "eval");
const GATE_KEYS = ["security", "installable", "domestic", "uninstallable"];
const GATE_STATUS = new Set(["pass", "warn", "fail", "unknown"]);
const GATE_RESULTS = new Set(["pass", "warn", "risk", "unavailable"]);
const ALLOWED_CAPS = new Set([3.0, 3.5]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CODE_RE = /^AGIDSH-E-[A-Z0-9][A-Z0-9-]*$/;
// R-02 结论卡：三态结论 + 必答六项（价格/速率、国内网络、隐私默认开关、卸载残留、DSH 版本区间、三种失败）
const VERDICTS = new Set(["install", "depends", "avoid"]);
const SIX_KEYS = ["price", "network", "privacy", "residue", "versionRange"];

function die(msg) {
  console.error("✗ " + msg);
  process.exit(1);
}

if (!fs.existsSync(DB_PATH)) die(`DB 不存在：${DB_PATH}`);
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA busy_timeout = 4000;");
const schema = fs.readFileSync(path.join(process.cwd(), "src", "lib", "eval", "schema.sql"), "utf8");

// 旧库补列（CREATE TABLE IF NOT EXISTS 不会给已有表加列）：R-02 conclusion_json
function ensureColumn(table, name, type) {
  try {
    const cols = db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
    if (!cols.includes(name)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${type}`);
  } catch (e) {
    console.error(`⚠ 补列 ${table}.${name} 失败（忽略）：${e.message}`);
  }
}

if (SCHEMA_ONLY) {
  db.exec(schema);
  ensureColumn("ec_eval_reports", "conclusion_json", "TEXT");
  console.log("✓ schema ready (CREATE TABLE/INDEX IF NOT EXISTS)");
  process.exit(0);
}

// ---------- 1) 读取文件 ----------
const oneFile = opt("--file");
let files = [];
if (oneFile) {
  files = [path.resolve(process.cwd(), oneFile)];
} else {
  if (!fs.existsSync(SEED_DIR)) die(`seed 目录不存在：${SEED_DIR}`);
  files = fs
    .readdirSync(SEED_DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .sort()
    .map((f) => path.join(SEED_DIR, f));
}
if (!files.length) die("没有可导入的评测 JSON");

function pluginExists(slug) {
  const r = db
    .prepare("SELECT 1 AS ok FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND slug = ? AND deleted_at IS NULL LIMIT 1")
    .get(slug);
  return !!r;
}

// ---------- 2) 校验（全部通过后才写库） ----------
function validate(rep, file) {
  const errs = [];
  const E = (m) => errs.push(m);
  const name = path.basename(file);

  if (!rep || typeof rep !== "object") return [`${name}: 不是 JSON 对象`];

  if (typeof rep.evalCode !== "string" || !CODE_RE.test(rep.evalCode)) E("evalCode 缺失或格式非法（需 AGIDSH-E-XXXX）");
  if (!rep.pluginName || typeof rep.pluginName !== "string") E("pluginName 必填");
  if (!rep.versionEvaluated || typeof rep.versionEvaluated !== "string") E("versionEvaluated 必填");
  if (!DATE_RE.test(String(rep.evaluatedAt || ""))) E("evaluatedAt 需 YYYY-MM-DD");
  if (!rep.dshVersion || typeof rep.dshVersion !== "string") E("dshVersion 必填");
  if (rep.recheckDue && !DATE_RE.test(String(rep.recheckDue))) E("recheckDue 需 YYYY-MM-DD");
  if (!GATE_RESULTS.has(rep.gateResult)) E("gateResult 需 pass|warn|risk|unavailable");
  if (!["L0", "L1", "L2"].includes(rep.level || "L1")) E("level 需 L0|L1|L2");

  const isDemo = rep.isDemo === true;
  if (isDemo && rep.pluginRef) E("isDemo=true 时 pluginRef 必须为 null（demo 不得挂真实插件页）");
  if (!isDemo) {
    if (!rep.pluginRef || typeof rep.pluginRef !== "string") {
      E("非 demo 报告必须填 pluginRef（真实插件 slug）");
    } else if (!pluginExists(rep.pluginRef) && !ALLOW_EXTERNAL) {
      E(`pluginRef 在 ec_plugins 中不存在：${rep.pluginRef}（站外插件请加 --allow-external）`);
    }
  }

  // gate
  const gate = rep.gate || {};
  if (!Array.isArray(gate.items) || gate.items.length !== 4) {
    E("gate.items 需为 4 项（security/installable/domestic/uninstallable）");
  } else {
    const keys = gate.items.map((x) => x && x.key).sort().join(",");
    if (keys !== [...GATE_KEYS].sort().join(",")) E(`gate.items key 需为 ${GATE_KEYS.join("/")}`);
    for (const it of gate.items) {
      if (!GATE_STATUS.has(it.status)) E(`gate.items[${it.key}].status 非法：${it.status}`);
    }
  }
  if (gate.cap != null) {
    if (!ALLOWED_CAPS.has(Number(gate.cap))) E(`gate.cap 只允许 3.0 / 3.5（实际 ${gate.cap}）`);
  }

  // dimensions: 5 维 × 4 子项
  const dims = rep.dimensions;
  if (!dims || typeof dims !== "object") {
    E("dimensions 必填");
  } else {
    for (const d of DIMS) {
      if (!dims[d] || typeof dims[d] !== "object") {
        E(`dimensions.${d} 缺失`);
        continue;
      }
      const items = dims[d].items;
      if (!items || typeof items !== "object") {
        E(`dimensions.${d}.items 缺失`);
        continue;
      }
      for (const k of ITEMS[d]) {
        const it = items[k];
        if (!it || typeof it !== "object") {
          E(`dimensions.${d}.items.${k} 缺失`);
          continue;
        }
        const s = it.score;
        if (s == null) {
          if ((rep.level || "L1") === "L1") E(`dimensions.${d}.items.${k}.score 不能为空（L1 须 20 项填满）`);
        } else if (typeof s !== "number" || s < 0 || s > 5) {
          E(`dimensions.${d}.items.${k}.score 需为 0–5 数字`);
        } else if ((s >= 4.5 || s <= 2.5) && (!Array.isArray(it.evidence) || it.evidence.length === 0)) {
          E(`dimensions.${d}.items.${k} 分数 ${s} 必须附证据（高分/低分无证据不得发布）`);
        }
        if (typeof it.reason !== "string" || !it.reason.trim()) E(`dimensions.${d}.items.${k}.reason 必填`);
        if (typeof it.userReason !== "string" || !it.userReason.trim()) E(`dimensions.${d}.items.${k}.userReason 必填`);
      }
    }
  }

  if (!rep.summary || typeof rep.summary !== "string") E("summary 必填");
  if (!rep.userSummary || typeof rep.userSummary !== "string") E("userSummary 必填");
  for (const f of ["pros", "cons", "fitFor", "notFitFor", "tests"]) {
    if (rep[f] != null && !Array.isArray(rep[f])) E(`${f} 需为数组`);
  }
  if (!rep.tests || !Array.isArray(rep.tests) || rep.tests.length === 0) E("tests 至少 1 条实测记录");
  if (rep.gateResult === "risk" && rep.total != null) E("risk 报告不应携带 total（分数会被忽略/清零）");

  // R-02 结论卡（=演示数据豁免；其余 L1 报告必须逐字段填满，缺项即校验失败）
  if (!isDemo) {
    const c = rep.conclusion;
    if (!c || typeof c !== "object" || Array.isArray(c)) {
      E("conclusion 必填（R-02 结论卡：verdict / maxCost / six）");
    } else {
      if (!VERDICTS.has(c.verdict)) E("conclusion.verdict 需 install|depends|avoid");
      if (typeof c.maxCost !== "string" || c.maxCost.trim().length < 8) E("conclusion.maxCost 必填（最大代价一句）");
      const six = c.six;
      if (!six || typeof six !== "object" || Array.isArray(six)) {
        E("conclusion.six 必填（必答六项）");
      } else {
        for (const k of SIX_KEYS) if (typeof six[k] !== "string" || !six[k].trim()) E(`conclusion.six.${k} 必填（必答六项缺项）`);
        if (!Array.isArray(six.failures) || six.failures.length !== 3) {
          E("conclusion.six.failures 需为 3 条（你会遇到的三种失败）");
        } else {
          six.failures.forEach((f, i) => {
            if (typeof f !== "string" || f.trim().length < 8) E(`conclusion.six.failures[${i}] 为空或过短`);
          });
          if (new Set(six.failures.map((f) => String(f).trim())).size !== 3) E("conclusion.six.failures 三条不得重复");
        }
      }
      // 冲突规则（FR-02-5）：结论卡不得与硬门槛 / 20 项分项矛盾
      if (dims && typeof dims === "object") {
        const sc = computeScores({ dimensions: dims, gate: rep.gate });
        const gateItems = Array.isArray(gate.items) ? gate.items : [];
        const anyFail = gateItems.some((x) => x && x.status === "fail");
        const dimVals = Object.values(sc.dims || {}).filter((v) => v != null);
        let minItem = null;
        for (const d of DIMS) for (const k of ITEMS[d]) {
          const s = dims[d]?.items?.[k]?.score;
          if (typeof s === "number" && (minItem == null || s < minItem)) minItem = s;
        }
        if (c.verdict === "install") {
          if (rep.gateResult === "risk" || rep.gateResult === "unavailable") E("冲突：gateResult 为 risk/unavailable 时不得 verdict=install");
          if (anyFail) E("冲突：硬门槛存在 fail 时不得 verdict=install");
          if (sc.total == null || sc.total < 3.5) E(`冲突：总分 ${sc.total} < 3.5 不得 verdict=install`);
          if (dimVals.some((v) => v < 3.0)) E("冲突：存在维度分 < 3.0 不得 verdict=install");
          if (minItem != null && minItem <= 2.5) E(`冲突：存在子项分 ${minItem} ≤ 2.5 不得 verdict=install`);
        }
        if (c.verdict === "avoid") {
          const low = (sc.total != null && sc.total < 3.0) || rep.gateResult === "risk" || rep.gateResult === "unavailable" || anyFail;
          if (!low) E("冲突：无低分（<3.0）或硬门槛失败时不得 verdict=avoid");
        }
      }
    }
  }

  return errs.map((e) => `${name}: ${e}`);
}

const reports = [];
let hasError = false;
for (const f of files) {
  let rep;
  try {
    rep = JSON.parse(fs.readFileSync(f, "utf8"));
  } catch (e) {
    console.error(`✗ ${path.basename(f)}: JSON 语法错误：${e.message}`);
    hasError = true;
    continue;
  }
  const errs = validate(rep, f);
  if (errs.length) {
    hasError = true;
    for (const e of errs) console.error("✗ " + e);
  } else {
    reports.push({ file: f, rep });
  }
}
if (hasError) {
  console.error("✗ 校验未通过：整批不写入（0 行变更）");
  process.exit(1);
}

// ---------- 3) 算分 + 组装 ----------
function addDays(dateStr, days) {
  const d = new Date(dateStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function normalize(rep, file) {
  const sc = computeScores({ dimensions: rep.dimensions, gate: rep.gate });
  const cap = rep.gate && rep.gate.cap != null ? Number(rep.gate.cap) : null;
  const gateJson = {
    items: rep.gate.items,
    cap,
    gateCode: (rep.gate && rep.gate.gateCode) || null,
    note: (rep.gate && rep.gate.note) || "",
  };
  const recheckDue = rep.recheckDue || addDays(rep.evaluatedAt, 90);
  const status = PUBLISH ? "published" : "draft";
  const now = new Date().toISOString();
  return {
    file,
    row: {
      eval_code: rep.evalCode,
      plugin_ref: rep.pluginRef || null,
      plugin_name: rep.pluginName,
      repo: rep.repo || null,
      npm: rep.npm || null,
      author: rep.author || null,
      license: rep.license || null,
      version_evaluated: rep.versionEvaluated,
      commit_sha: rep.commit || null,
      level: rep.level || "L1",
      method: rep.method || METHOD,
      evaluated_at: rep.evaluatedAt,
      recheck_due: recheckDue,
      dsh_version: rep.dshVersion,
      environment: rep.environment || null,
      evaluators: JSON.stringify(rep.evaluators || []),
      is_demo: rep.isDemo ? 1 : 0,
      gate_result: rep.gateResult,
      gate_json: JSON.stringify(gateJson),
      cap,
      gate_code: gateJson.gateCode,
      dimensions_json: JSON.stringify(rep.dimensions),
      total: sc.total,
      summary: rep.summary,
      user_summary: rep.userSummary,
      pros_json: JSON.stringify(rep.pros || []),
      cons_json: JSON.stringify(rep.cons || []),
      fit_for_json: JSON.stringify(rep.fitFor || []),
      not_fit_for_json: JSON.stringify(rep.notFitFor || []),
      advice: rep.advice || null,
      alternatives_json: JSON.stringify(rep.alternatives || []),
      conclusion_json: rep.conclusion ? JSON.stringify(rep.conclusion) : null,
      tests_json: JSON.stringify(rep.tests || []),
      status,
      published_at: status === "published" ? now : null,
      updated_at: now,
    },
    sc,
  };
}

// ---------- 4) 写入（单事务，幂等 upsert） ----------
const cols = [
  "eval_code", "plugin_ref", "plugin_name", "repo", "npm", "author", "license",
  "version_evaluated", "commit_sha", "level", "method", "evaluated_at", "recheck_due",
  "dsh_version", "environment", "evaluators", "is_demo",
  "gate_result", "gate_json", "cap", "gate_code", "dimensions_json", "total",
  "summary", "user_summary", "pros_json", "cons_json", "fit_for_json", "not_fit_for_json",
  "advice", "alternatives_json", "conclusion_json", "tests_json", "status", "published_at", "updated_at",
];
const updates = cols
  .filter((c) => !["eval_code", "published_at"].includes(c))
  .map((c) => `${c} = excluded.${c}`)
  .concat(["published_at = COALESCE(ec_eval_reports.published_at, excluded.published_at)"])
  .join(", ");
const sql = `INSERT INTO ec_eval_reports (${cols.join(",")}, created_at)
VALUES (${cols.map(() => "?").join(",")}, ?)
ON CONFLICT(eval_code) DO UPDATE SET ${updates}`;

let inserted = 0;
let updated = 0;
try {
  db.exec(schema);
  ensureColumn("ec_eval_reports", "conclusion_json", "TEXT");
  db.exec("BEGIN");
  const existsStmt = db.prepare("SELECT 1 AS ok FROM ec_eval_reports WHERE eval_code = ? LIMIT 1");
  const ins = db.prepare(sql);
  for (const { rep, file } of reports) {
    const { row, sc } = normalize(rep, file);
    const existed = !!existsStmt.get(row.eval_code);
    ins.run(...cols.map((c) => row[c]), row.updated_at);
    if (existed) updated++;
    else inserted++;
    console.log(
      `· ${row.eval_code} ${row.plugin_name} ${row.version_evaluated} → total=${row.total ?? "null"} stars=${sc.stars ?? "null"} status=${row.status}${row.is_demo ? " [demo]" : ""}`,
    );
  }
  db.exec("COMMIT");
} catch (e) {
  try {
    db.exec("ROLLBACK");
  } catch {}
  console.error("✗ 写库失败，已回滚：" + e.message);
  process.exit(1);
} finally {
  try {
    db.close();
  } catch {}
}

console.log(`✓ seed:eval 完成：新增 ${inserted} / 更新 ${updated}（共 ${reports.length} 份，` + (PUBLISH ? "已发布" : "草稿") + "）");
