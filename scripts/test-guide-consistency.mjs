// 一致性交叉验证：sitemap 用的 SQL 判定 vs 详情页用的正文解析判定，必须得到同一个集合
import { DatabaseSync } from 'node:sqlite';
import { getGuidePluginSlugs, hasGuideContent } from '../src/utils/guide-index.ts';

const db = new DatabaseSync(new URL('../data.db', import.meta.url).pathname, { readOnly: true });

const rows = db.prepare("select slug, content from ec_plugins where locale='zh-CN' and status='published' and deleted_at is null").all();

const byParse = new Set();
for (const r of rows) {
	let t = [];
	try { t = JSON.parse(r.content || '[]'); } catch { t = []; }
	if (hasGuideContent(t)) byParse.add(r.slug);
}
const bySql = new Set(getGuidePluginSlugs());

const onlyParse = [...byParse].filter((s) => !bySql.has(s));
const onlySql = [...bySql].filter((s) => !byParse.has(s));

console.log('published zh   =', rows.length);
console.log('SQL 判定集合   =', bySql.size);
console.log('解析判定集合   =', byParse.size);
console.log('两集合完全一致 =', onlyParse.length === 0 && onlySql.length === 0);
if (onlyParse.length) console.log('  仅解析命中:', onlyParse.slice(0, 10));
if (onlySql.length) console.log('  仅SQL命中 :', onlySql.slice(0, 10));

db.close();
process.exit(onlyParse.length === 0 && onlySql.length === 0 ? 0 : 1);
