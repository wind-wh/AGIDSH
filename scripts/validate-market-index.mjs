#!/usr/bin/env node
/**
 * 校验 public/dsh/market/index.json 是否仍符合 DSH 插件市场索引 format 1。
 *
 * 背景：format 1 是严格格式，官方文档写明「一处不合法，dsh 会拒收整份文档」。
 * 本仓库的索引带 metadata.licensing 声明块（非 format 1 标准字段），
 * 官方解析器 @deepseek-ai/dsh-plugin-market-index 会忽略未知键，
 * 但重建索引时若误改已声明字段会导致客户端整份拒收 —— 故固化为门禁。
 *
 * 用法：
 *   node scripts/validate-market-index.mjs
 *   node scripts/validate-market-index.mjs --json
 *
 * 依赖：@deepseek-ai/dsh-plugin-market-index（仅校验时需要，非运行时依赖）
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const INDEX_PATH = resolve(HERE, '..', 'public', 'dsh', 'market', 'index.json');
const INDEX_URL = 'https://www.agidsh.com/dsh/market/index.json';

const asJson = process.argv.includes('--json');

function fail(msg) {
  if (asJson) {
    console.log(JSON.stringify({ ok: false, error: msg }, null, 2));
  } else {
    console.error(`✗ ${msg}`);
  }
  process.exit(1);
}

let doc;
try {
  doc = JSON.parse(readFileSync(INDEX_PATH, 'utf8'));
} catch (e) {
  fail(`无法读取或解析 ${INDEX_PATH}: ${e.message}`);
}

// ---- 结构自检（不依赖官方包，任何环境都能跑） ----
const checks = [];
const add = (name, ok, detail = '') => checks.push({ name, ok, detail });

add('format === 1', doc.format === 1, `实际 ${JSON.stringify(doc.format)}`);
add('title 含 en', typeof doc.title === 'object' && typeof doc.title?.en === 'string',
  typeof doc.title === 'object' ? `en=${JSON.stringify(doc.title?.en)?.slice(0, 40)}` : 'title 非对象');
add('metadata 存在', !!doc.metadata && typeof doc.metadata === 'object');
add('metadata.sortKeys 为对象', doc.metadata?.sortKeys && typeof doc.metadata.sortKeys === 'object');
add('metadata.categories 为对象', doc.metadata?.categories && typeof doc.metadata.categories === 'object');
add('plugins 为非空数组', Array.isArray(doc.plugins) && doc.plugins.length > 0, `${doc.plugins?.length ?? 0} 条`);

// 插件级：name 唯一且为合法 npm 包名
const names = new Set();
let dupNames = 0;
let badName = 0;
let badVersions = 0;
const NPM_NAME = /^(?:@[a-z0-9-*~][a-z0-9-*._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/;
for (const p of doc.plugins ?? []) {
  if (typeof p.name !== 'string' || !NPM_NAME.test(p.name)) badName++;
  if (names.has(p.name)) dupNames++;
  names.add(p.name);
  if (!Array.isArray(p.versions) || p.versions.length === 0) badVersions++;
}
add('插件 name 合法', badName === 0, `${badName} 个非法`);
add('插件 name 唯一', dupNames === 0, `${dupNames} 个重复`);
add('插件 versions 非空', badVersions === 0, `${badVersions} 个为空`);

// licensing 声明块存在性
add('metadata.licensing 存在', !!doc.metadata?.licensing);
add('licensing 标注了上游字段', Array.isArray(doc.metadata?.licensing?.upstreamFields));

const structural = checks.every((c) => c.ok);

// ---- 官方解析器校验（若已安装） ----
let official = null;
try {
  const { parseMarketIndex } = await import('@deepseek-ai/dsh-plugin-market-index');
  try {
    parseMarketIndex(doc, INDEX_URL);
    official = { ok: true, note: '官方解析器校验通过' };
  } catch (e) {
    official = { ok: false, note: `官方解析器拒绝: ${e.message}` };
  }
} catch {
  official = { ok: null, note: '未安装 @deepseek-ai/dsh-plugin-market-index，跳过官方校验（npm i -D @deepseek-ai/dsh-plugin-market-index 可启用）' };
}

const ok = structural && official.ok !== false;

if (asJson) {
  console.log(JSON.stringify({ ok, checks, official, plugins: doc.plugins?.length ?? 0 }, null, 2));
} else {
  for (const c of checks) {
    console.log(`${c.ok ? '✓' : '✗'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
  }
  console.log(`${official.ok === null ? '○' : official.ok ? '✓' : '✗'} ${official.note}`);
  console.log(ok ? `\nALL PASS（${checks.length} 项结构检查${official.ok === true ? ' + 官方解析器' : ''}）` : '\nFAIL');
}

process.exit(ok ? 0 : 1);
