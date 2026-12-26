-- TRACE-DSH L0+ 动态观测（路线 A · 特需补充层）快照（站点只读展示；seed-l0plus.mjs 幂等重建）
-- 口径：只记录隔离沙箱里的动态事实与四态标签（ok / partial / blocked / unchecked），不存 L1 评分。
CREATE TABLE IF NOT EXISTS ec_l0plus_results (
  plugin_ref TEXT PRIMARY KEY,
  repo TEXT,
  title TEXT,
  stars INTEGER DEFAULT 0,
  categories_json TEXT,
  npm_pkg TEXT,
  npm_version TEXT,
  verdict TEXT NOT NULL,
  probed_at TEXT,
  snapshot_at TEXT,
  registry TEXT,
  install_ok INTEGER DEFAULT 0,
  install_ms INTEGER DEFAULT 0,
  legacy_peer_deps INTEGER DEFAULT 0,
  pkg_bytes INTEGER DEFAULT 0,
  pkg_files INTEGER DEFAULT 0,
  deps_count INTEGER DEFAULT 0,
  lifecycle_json TEXT,
  bins_json TEXT,
  cli_ok INTEGER DEFAULT 0,
  cli_bins INTEGER DEFAULT 0,
  dsh_mount_ok INTEGER DEFAULT 0,
  dsh_mount_note TEXT,
  total_ms INTEGER DEFAULT 0,
  l0_verdict TEXT,
  error_code TEXT,
  error_note TEXT,
  payload_json TEXT,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_ec_l0plus_verdict ON ec_l0plus_results(verdict);
CREATE INDEX IF NOT EXISTS idx_ec_l0plus_stars ON ec_l0plus_results(stars);