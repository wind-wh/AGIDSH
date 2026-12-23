-- TRACE-DSH 评测报告读模型（只增表，不动 ec_plugins / 旧表）
CREATE TABLE IF NOT EXISTS ec_eval_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  eval_code TEXT NOT NULL UNIQUE,
  plugin_ref TEXT,
  plugin_name TEXT NOT NULL,
  repo TEXT,
  npm TEXT,
  author TEXT,
  license TEXT,
  version_evaluated TEXT NOT NULL,
  commit_sha TEXT,
  level TEXT NOT NULL DEFAULT 'L1',
  method TEXT NOT NULL DEFAULT 'TRACE-DSH v1.0',
  evaluated_at TEXT NOT NULL,
  recheck_due TEXT,
  dsh_version TEXT NOT NULL,
  environment TEXT,
  evaluators TEXT,
  is_demo INTEGER NOT NULL DEFAULT 0,
  gate_result TEXT NOT NULL DEFAULT 'pass',
  gate_json TEXT,
  cap REAL,
  gate_code TEXT,
  dimensions_json TEXT NOT NULL,
  total REAL,
  summary TEXT,
  user_summary TEXT,
  pros_json TEXT,
  cons_json TEXT,
  facts_json TEXT,
  tests_json TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_eval_ref ON ec_eval_reports(plugin_ref, status, evaluated_at DESC);
CREATE INDEX IF NOT EXISTS idx_eval_pub ON ec_eval_reports(status, is_demo, total DESC);
CREATE INDEX IF NOT EXISTS idx_eval_recheck ON ec_eval_reports(status, recheck_due);
