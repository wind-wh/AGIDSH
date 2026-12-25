#!/usr/bin/env node
// 三层验证 CLI · 生成到目标项目后自包含运行，只依赖 Node 内置模块与标准 CDP 端口。
//   check    确定性检查（每轮必跑）
//   smoke    运行时冒烟（任务末，CDP）
//   explore  随机探索 + 不变量（定时 / 外层循环）
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EVIDENCE = path.join(ROOT, 'evidence');
const DOCS = ['AGENTS.md', 'ACCEPTANCE.md', '.agent/state.md', '.agent/decisions.md'];
const layer = process.argv[2] || 'check';

const config = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'verify.config.json'), 'utf8')); }
  catch { return { commands: [], invariants: [], explore: { steps: 40 }, cdp: { url: 'http://127.0.0.1:9222' } }; }
})();

function evidence(name, text) {
  fs.mkdirSync(EVIDENCE, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(path.join(EVIDENCE, `${name}-${stamp}.log`), text);
  fs.writeFileSync(path.join(EVIDENCE, `${name}-latest.log`), text);
}

function finish(name, lines, problems, skipped = false) {
  const head = `verify ${name}: ${skipped ? 'SKIP' : problems.length ? 'FAIL' : 'OK'} · ${new Date().toISOString()}`;
  const text = [head, ...lines, ...(problems.length ? ['--- problems ---', ...problems] : [])].join('\n') + '\n';
  evidence(`verify-${name}`, text);
  console.log(text.trimEnd());
  // 跳过不等于通过：SKIP 若返回 0，agent 会把「没验证」误判为「验证通过」
  if (problems.length) process.exitCode = 1;
  else if (skipped) process.exitCode = config.allowSkip === true ? 0 : 2;
  else process.exitCode = 0;
}

function check() {
  const lines = [];
  const problems = [];

  // 出厂体检哨兵：证明这个脚本真的会失败，防止 agent 自写自判「全绿」
  if (fs.existsSync(path.join(ROOT, '.agent', '.selftest-fail'))) {
    problems.push('SELFTEST sentinel present: .agent/.selftest-fail');
  }

  for (const d of DOCS) {
    const ok = fs.existsSync(path.join(ROOT, d));
    lines.push(`[${ok ? 'OK' : 'FAIL'}] doc ${d}`);
    if (!ok) problems.push(`missing doc: ${d}`);
  }
  const ap = path.join(ROOT, 'AGENTS.md');
  if (fs.existsSync(ap)) {
    const n = fs.readFileSync(ap, 'utf8').split('\n').length;
    lines.push(`[${n < 60 ? 'OK' : 'FAIL'}] AGENTS.md ${n} lines (budget 60)`);
    if (n >= 60) problems.push(`AGENTS.md too long: ${n}`);
  }

  const baseline = Array.isArray(config.baseline) ? config.baseline.filter((b) => b && b.name) : [];
  if (baseline.length) lines.push(`baseline: ${baseline.length} 条欠账（只减不增；新检查零容忍）`);

  for (const c of config.commands || []) {
    const r = spawnSync(c.cmd, { cwd: ROOT, shell: true, encoding: 'utf8', timeout: 180000 });
    const code = r.status ?? 1;
    const out = (r.stdout || '') + (r.stderr || '');
    const debt = baseline.find((b) => b.name === c.name);

    if (code === 0) {
      lines.push(`[OK] ${c.name}: ${c.cmd} (exit 0)`);
      // 欠账消失可能是真修好了，也可能是检查被掏空了。两种都得让人看一眼。
      if (debt) lines.push(`[DEBT CLEARED] ${c.name}: 从 baseline 删掉这条，并确认该检查仍会报错`);
      continue;
    }

    if (!debt) {
      lines.push(`[FAIL] ${c.name}: ${c.cmd} (exit ${code})`);
      problems.push(`${c.name} failed with exit ${code}`);
      const tail = out.slice(-2000).trim();
      if (tail) lines.push(tail);
      continue;
    }

    // 有欠账也不能一律放行，按 baseline 声明的口径判定
    if (debt.mode === 'count') {
      const m = out.match(new RegExp(debt.regex || '(\\d+)'));
      const cur = m ? Number(m[1]) : null;
      if (cur === null) {
        lines.push(`[FAIL] ${c.name}: baseline 记的是数量，输出里解析不到数字（regex ${debt.regex}）`);
        problems.push(`${c.name}: baseline count unparseable; 欠账不许变成静默通过`);
      } else if (cur > Number(debt.max)) {
        lines.push(`[FAIL] ${c.name}: ${cur} 处 > baseline ${debt.max}，欠账增加了`);
        problems.push(`${c.name} grew from ${debt.max} to ${cur}`);
      } else {
        lines.push(`[DEBT] ${c.name}: ${cur}/${debt.max}${cur < Number(debt.max) ? `，已减少，把 max 调到 ${cur}` : ''} — ${debt.reason || ''}`);
      }
    } else {
      lines.push(`[DEBT] ${c.name}: 整条检查记欠账（mode=fail，分不出新旧违规）— ${debt.reason || ''}`);
      lines.push('[HINT] 想让欠账只减不增：用 mode=count 记数量，或把这条检查拆成具名的单条检查');
    }
  }
  if (!(config.commands || []).length) lines.push('[WARN] no project commands configured; add via verify.config.json');

  finish('check', lines, problems);
}

// 最小 CDP 客户端：只用标准调试端口，不依赖任何 harness 插件 API
async function cdp(url, work, timeoutMs = 12000) {
  if (typeof WebSocket === 'undefined') return { skipped: true, reason: 'global WebSocket unavailable (need Node 22+)', errors: [] };
  let targets;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 1500);
    const r = await fetch(`${url}/json/list`, { signal: ctl.signal });
    clearTimeout(timer);
    targets = await r.json();
  } catch (e) {
    return { skipped: true, reason: `CDP unreachable at ${url}: ${e.message}`, errors: [] };
  }
  const page = (targets || []).find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
  if (!page) return { skipped: true, reason: 'no page target on CDP endpoint', errors: [] };

  return await new Promise((resolve) => {
    let ws;
    try { ws = new WebSocket(page.webSocketDebuggerUrl); }
    catch (e) { return resolve({ skipped: true, reason: e.message, errors: [] }); }
    const pending = new Map();
    const errors = [];
    let seq = 0;
    let settled = false;
    const done = (v) => { if (!settled) { settled = true; resolve(v); } };
    const guard = setTimeout(() => { try { ws.close(); } catch { /* noop */ } done({ skipped: true, reason: 'CDP overall timeout', errors }); }, timeoutMs);

    const send = (method, params = {}) => new Promise((res) => {
      const id = ++seq;
      const t = setTimeout(() => { pending.delete(id); res({ error: 'timeout' }); }, 3000);
      pending.set(id, (m) => { clearTimeout(t); res(m); });
      try { ws.send(JSON.stringify({ id, method, params })); }
      catch (e) { clearTimeout(t); pending.delete(id); res({ error: e.message }); }
    });

    ws.onmessage = (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
      if (m.method === 'Runtime.exceptionThrown') errors.push(`exception: ${m.params?.exceptionDetails?.text || 'unknown'}`);
      if (m.method === 'Log.entryAdded' && m.params?.entry?.level === 'error') errors.push(`console: ${m.params.entry.text}`);
      if (m.method === 'Network.loadingFailed') errors.push(`network: ${m.params?.errorText || 'unknown'}`);
    };
    ws.onerror = () => { clearTimeout(guard); done({ skipped: true, reason: 'CDP websocket error', errors }); };
    ws.onopen = async () => {
      try {
        for (const m of ['Runtime.enable', 'Log.enable', 'Network.enable', 'Page.enable']) await send(m);
        const result = await work({ send, errors });
        clearTimeout(guard);
        try { ws.close(); } catch { /* noop */ }
        done({ skipped: false, errors, result });
      } catch (e) {
        clearTimeout(guard);
        try { ws.close(); } catch { /* noop */ }
        done({ skipped: true, reason: e.message, errors });
      }
    };
  });
}

const cdpUrl = () => process.env.CDP_URL || config.cdp?.url || 'http://127.0.0.1:9222';

async function smoke() {
  const lines = [];
  const problems = [];
  const r = await cdp(cdpUrl(), async ({ send, errors }) => {
    const info = await send('Runtime.evaluate', {
      expression: '({ title: document.title, url: location.href, ready: document.readyState })',
      returnByValue: true,
    });
    const value = info.result?.result?.value;
    lines.push(`page: ${JSON.stringify(value ?? null)}`);
    if (config.smokeExpression) {
      await send('Runtime.evaluate', { expression: config.smokeExpression, returnByValue: true });
      lines.push(`custom smoke expression executed`);
    }
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    if (shot.result?.data) {
      const p = path.join(EVIDENCE, 'smoke-latest.png');
      fs.mkdirSync(EVIDENCE, { recursive: true });
      fs.writeFileSync(p, Buffer.from(shot.result.data, 'base64'));
      lines.push(`screenshot: evidence/smoke-latest.png`);
    }
    return errors.slice();
  });

  if (r.skipped) {
    lines.push(`SKIP reason: ${r.reason}`);
    lines.push('提示: 启动带 --remote-debugging-port=9222 的浏览器，或设置 CDP_URL');
    return finish('smoke', lines, problems, true);
  }
  for (const e of r.errors) lines.push(`[ERROR] ${e}`);
  if (r.errors.length) problems.push(`${r.errors.length} runtime error(s) observed`);
  finish('smoke', lines, problems);
}

async function explore() {
  const lines = [];
  const problems = [];
  const steps = Math.max(1, Number(config.explore?.steps ?? 40));
  const invariants = config.invariants || [];

  // 优先用 Bombadil 的零配置默认检查；未安装则回退内置随机探索
  if (config.explore?.bombadil !== false) {
    const b = spawnSync('bombadil', ['test', process.env.APP_URL || 'http://127.0.0.1:3000'], {
      cwd: ROOT, shell: true, encoding: 'utf8', timeout: 180000,
    });
    if (!b.error && b.status === 0) {
      lines.push('[OK] bombadil test passed');
      return finish('explore', lines, problems);
    }
    if (b.error) lines.push(`[INFO] bombadil 未安装或不可执行，使用内置随机探索 (${b.error.code || 'unknown'})`);
    else { lines.push(`[WARN] bombadil exit ${b.status}; 继续内置探索`); lines.push((b.stdout || '').slice(-1000)); }
  }

  const r = await cdp(cdpUrl(), async ({ send, errors }) => {
    const violations = [];
    for (let i = 0; i < steps; i++) {
      const action = `(()=>{try{const els=[...document.querySelectorAll('a,button,input,select,[role=button]')].filter(e=>e.offsetParent!==null);if(els.length&&Math.random()<0.7){els[Math.floor(Math.random()*els.length)].click();}else{window.scrollBy(0,Math.floor(Math.random()*600-300));}return true;}catch(e){return false;}})()`;
      const a = await send('Runtime.evaluate', { expression: action, returnByValue: true });
      if (a?.error) { lines.push(`[WARN] CDP 调用超时，探索提前中止于第 ${i} 步`); break; }
      for (const inv of invariants) {
        const q = await send('Runtime.evaluate', {
          expression: `(()=>{try{return Boolean(${inv.expr});}catch(e){return false;}})()`,
          returnByValue: true,
        });
        if (q.result?.result?.value === false) violations.push(`step ${i}: ${inv.name} = false`);
      }
    }
    lines.push(`explored ${steps} random steps against ${invariants.length} invariants`);
    return { violations, errors: errors.slice() };
  }, Math.min(180000, steps * 1000 + 20000));

  if (r.skipped) {
    lines.push(`SKIP reason: ${r.reason}`);
    lines.push('提示: 启动 CDP 浏览器后可获得真正的状态空间探索');
    return finish('explore', lines, problems, true);
  }
  for (const v of r.result?.violations || []) lines.push(`[VIOLATION] ${v}`);
  for (const e of r.result?.errors || []) lines.push(`[ERROR] ${e}`);
  if ((r.result?.violations || []).length) problems.push(`${r.result.violations.length} invariant violation(s)`);
  if ((r.result?.errors || []).length) problems.push(`${r.result.errors.length} runtime error(s)`);
  finish('explore', lines, problems);
}

function help() {
  console.log(`verify · 三层验证
  node scripts/verify.mjs check     确定性检查（lint / 类型 / 测试 / 文档契约 / 哨兵 / 欠账基线）
  node scripts/verify.mjs smoke     CDP 运行时冒烟，抓 console / pageError / networkError
  node scripts/verify.mjs explore   随机探索 + 不变量（可用 Bombadil）
退出码: 0 通过 / 1 失败 / 2 跳过（SKIP 不算通过，除非 config.allowSkip=true）
环境变量: CDP_URL, APP_URL`);
}

if (layer === 'check') check();
else if (layer === 'smoke') await smoke();
else if (layer === 'explore') await explore();
else if (['--help', '-h', 'help'].includes(layer)) help();
else { console.error(`unknown layer: ${layer}`); help(); process.exitCode = 1; }
