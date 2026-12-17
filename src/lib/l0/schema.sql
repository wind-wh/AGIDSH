-- TRACE-DSH L0 自动安全体检快照（站点只读展示；seed-l0.mjs 幂等重建）
CREATE TABLE IF NOT EXISTS ec_l0_results (
  plugin_ref TEXT PRIMARY KEY,
  repo TEXT,
  title TEXT,
  stars INTEGER DEFAULT 0,
  categories_json TEXT,
  license TEXT,
  archived INTEGER DEFAULT 0,
  verdict TEXT NOT NULL,
  final_verdict TEXT NOT NULL,
  coverage TEXT,
  ai_verdict TEXT,
  ai_confidence REAL,
  ai_reason TEXT,
  ai_advice TEXT,
  manual_verdict TEXT,
  manual_note TEXT,
  reasons_json TEXT,
  capabilities_json TEXT,
  domains_json TEXT,
  notes_json TEXT,
  scanned_files INTEGER DEFAULT 0,
  candidate_files INTEGER DEFAULT 0,
  scanned_bytes INTEGER DEFAULT 0,
  blob_count INTEGER DEFAULT 0,
  tree_sha TEXT,
  pushed_at TEXT,
  last_push TEXT,
  snapshot_at TEXT,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_ec_l0_final_verdict ON ec_l0_results(final_verdict);
CREATE INDEX IF NOT EXISTS idx_ec_l0_stars ON ec_l0_results(stars);
