// stats/retrieval.js — 检索层：BM25 倒排索引（CSR 紧凑存储）+ 可选向量混合
//
// 2026-12-01 重做建索引路径（线上 P0：AI 搜索请求超时）
//
// 事故：2026-12-01 20:35（UTC 12:35）线上 /api/search?q=cad 总耗时 91716ms，
//   前端 30s AbortController 先行放弃 → 用户看到「AI 搜索出错：请求超时」。
//   根因不在模型/精排（rerank 只用了 670ms），而在**倒排索引重建**：
//   [retrieval] BM25 built: docs=9310 terms=197112 postings=2999693 build=76758ms
//   每次夜更改了 catalog.json / build/intros 目录 → corpusKey 变化 → 下一次搜索请求
//   在**请求路径上同步重建整个 BM25 索引**，63~77 秒 > 前端 30 秒预算。
//   重建期间整个 Node 事件循环被阻塞（统计上报、/admin、健康检查一起卡住）。
//
// 为什么旧实现这么慢（本地分阶段实测，同规模 6.5M postings）：
//   P1 tokenize 2.5s / P2 tf 计数 2.7s / P3 词号+分配 9.2s / P4 CSR 填充 3.7s
//   真正的杀手是 P3：为**每个 (文档, 词) 组合** new 一个 Float64Array(nF)，
//   300 万个 typed array 对象 + 300 万条 Map 条目 → 堆暴涨、GC 反复扫 → 线上那台
//   Windows VPS 上表现为 63~77s、RSS 峰值接近 1GB。
//
// 新实现（同一套分词与打分公式，结果逐条等价，见 tools/bench-retrieval.js）：
//   · 分词不再产生中间 token 数组，也不再给每个 token 拼前缀字符串
//     （中文用 charCode 编码：单字 = code，二字 = (c1<<16)|c2；英文词才落字符串）
//   · 每个 (文档, 词) 只占**倒排序列里的一段连续槽位**，tf 直接写进 Float32Array，
//     零对象分配；文档内用 Map<tid, 槽位> 去重，文档间复用同一张表
//   · CSR 布局与打分公式完全不变 → BM25 分数、排序、idf、avgLen 与旧实现一致
//
// 公开 API 不变：BM25Index / tokenize / createEmbedder / cosine / vectorSearch /
// fuseRRF / FIELDS / FIELD_W
'use strict';

const K1 = 1.5;          // BM25 词频饱和参数
const B = 0.75;          // BM25 长度归一化参数
const UNIGRAM_W = 0.35;  // 中文单字降权
const RRF_K = 60;        // RRF 平滑常数

// 多字段权重：导读是语义主体，权重最高
const FIELDS = ['intro', 'description', 'repo', 'name', 'catText'];
const FIELD_W = [3.0, 1.2, 1.5, 1.0, 1.2];

// 词命名空间（避免给每个 token 拼 'a:' / '1:' / '2:' 前缀字符串）
const NS_ASCII = 0;   // 英文/数字词：key = 单词字符串
const NS_UNI = 1;     // 中文单字：key = charCode
const NS_BI = 2;      // 中文二字：key = (c1 << 16) | c2

/* -------------------- 分词 -------------------- */
// 旧分词器：保留导出（兼容旧调用方与自测）。建索引已改用 scanTokens（零字符串分配）。
// 'a:word' ASCII 词 / '1:字' 中文单字 / '2:二字' 中文相邻二字
function tokenize(text) {
  const out = [];
  const s = String(text == null ? '' : text);
  if (!s) return out;
  const lower = s.toLowerCase();
  const ascii = lower.match(/[a-z0-9][a-z0-9_\-]+/g);
  if (ascii) for (const w of ascii) out.push('a:' + w);
  const cn = lower.replace(/[^\u4e00-\u9fa5]+/g, '\u0000');
  for (const seg of cn.split('\u0000')) {
    if (!seg) continue;
    for (let i = 0; i < seg.length; i++) out.push('1:' + seg[i]);
    for (let i = 0; i < seg.length - 1; i++) out.push('2:' + seg.slice(i, i + 2));
  }
  return out;
}

function termWeight(term) {
  return (term.charCodeAt(0) === 49 && term[1] === ':') ? UNIGRAM_W : 1.0;
}

/**
 * 无分配扫描器：逐 token 回调 (ns, key, word)，并返回 token 总数（= 旧 toks.length）。
 * 语义与旧 tokenize() 完全一致：
 *   · ASCII 词：/[a-z0-9][a-z0-9_\-]+/（首字符必须是字母数字，且总长 ≥ 2）
 *   · 中文：连续汉字段内切「单字 + 相邻二字」，跨非汉字不成词
 */
function scanTokens(text, cb) {
  const s0 = String(text == null ? '' : text);
  if (!s0) return 0;
  const s = s0.toLowerCase();
  const n = s.length;
  let count = 0;
  let i = 0;
  let prevCn = -1;         // 上一个汉字的 charCode（-1 = 上一个不是汉字）
  while (i < n) {
    const c = s.charCodeAt(i);
    if (c >= 0x4e00 && c <= 0x9fa5) {
      cb(NS_UNI, c, null);
      count++;
      if (prevCn >= 0) { cb(NS_BI, (prevCn << 16) | c, null); count++; }
      prevCn = c;
      i++;
      continue;
    }
    prevCn = -1;
    // ASCII 词：连续 [a-z0-9_-] 段里，从第一个 [a-z0-9] 起取到段尾（与旧正则等价）
    const isAlnum = (x) => (x >= 97 && x <= 122) || (x >= 48 && x <= 57);
    const isWordChar = (x) => isAlnum(x) || x === 95 || x === 45;
    if (isWordChar(c)) {
      let j = i + 1;
      while (j < n && isWordChar(s.charCodeAt(j))) j++;
      let st = i;
      while (st < j && !isAlnum(s.charCodeAt(st))) st++;
      if (st < j && (j - st) >= 2) { cb(NS_ASCII, 0, s.slice(st, j)); count++; }
      i = j;
      continue;
    }
    i++;
  }
  return count;
}

/* -------------------- BM25 索引（CSR） -------------------- */
class BM25Index {
  /**
   * @param {Array<{id?:string, intro?:string, description?:string, repo?:string, name?:string, catText?:string}>} docs
   */
  constructor(docs) {
    const t0 = Date.now();
    this.docs = docs || [];
    this.n = this.docs.length;
    this.nF = FIELDS.length;

    // 词表：三个命名空间各自一张表，词号（tid）全局统一
    const mapAscii = new Map();   // word -> tid
    const mapUni = new Map();     // charCode -> tid
    const mapBi = new Map();      // (c1<<16|c2) -> tid
    const termRaw = [];           // tid -> 原始词（单词 / 单字 / 二字）
    const termW = [];             // tid -> 权重（单字 UNIGRAM_W，其余 1.0）
    const df = [];                // tid -> 文档频率
    const docLen = new Float32Array(this.n * this.nF);

    const getTid = (ns, key, word) => {
      let tid;
      if (ns === NS_ASCII) {
        tid = mapAscii.get(word);
        if (tid === undefined) {
          tid = termRaw.length; mapAscii.set(word, tid);
          termRaw.push(word); termW.push(1.0); df.push(0);
        }
      } else if (ns === NS_UNI) {
        tid = mapUni.get(key);
        if (tid === undefined) {
          tid = termRaw.length; mapUni.set(key, tid);
          termRaw.push(String.fromCharCode(key)); termW.push(UNIGRAM_W); df.push(0);
        }
      } else {
        tid = mapBi.get(key);
        if (tid === undefined) {
          tid = termRaw.length; mapBi.set(key, tid);
          termRaw.push(String.fromCharCode((key >>> 16) & 0xffff, key & 0xffff)); termW.push(1.0); df.push(0);
        }
      }
      return tid;
    };

    // --- 倒排序列（文档序），最后转 CSR ---
    let cap = Math.max(4096, this.n * 48);
    let seqTid = new Int32Array(cap);
    let seqDoc = new Int32Array(cap);
    let seqTf = new Float32Array(cap * this.nF);
    let seqN = 0;
    const ensure = (need) => {
      if (seqN + need <= cap) return;
      let nc = cap;
      while (nc < seqN + need) nc *= 2;
      const t = new Int32Array(nc); t.set(seqTid); seqTid = t;
      const d = new Int32Array(nc); d.set(seqDoc); seqDoc = d;
      const f = new Float32Array(nc * this.nF); f.set(seqTf); seqTf = f;
      cap = nc;
    };

    // --- 逐文档建索引：文档内 tid -> 倒排槽位 ---
    const slotOf = new Map();      // tid -> 槽位
    let slotPos = new Int32Array(1024);   // 槽位 -> 倒排序列位置
    let slotCap = 1024;

    for (let i = 0; i < this.n; i++) {
      const doc = this.docs[i] || {};
      slotOf.clear();
      let slotN = 0;
      for (let fi = 0; fi < this.nF; fi++) {
        const cnt = scanTokens(doc[FIELDS[fi]], (ns, key, word) => {
          const tid = getTid(ns, key, word);
          let slot = slotOf.get(tid);
          if (slot === undefined) {
            slot = slotN++;
            slotOf.set(tid, slot);
            df[tid]++;
            if (slot >= slotCap) {
              let nc = slotCap;
              while (nc <= slot) nc *= 2;
              const p = new Int32Array(nc); p.set(slotPos); slotPos = p; slotCap = nc;
            }
            ensure(1);
            const pos = seqN++;
            seqTid[pos] = tid;
            seqDoc[pos] = i;
            slotPos[slot] = pos;
          }
          seqTf[slotPos[slot] * this.nF + fi]++;
        });
        docLen[i * this.nF + fi] = cnt;
      }
    }

    // --- 定型为 CSR（布局与旧实现一致：同一词的 postings 按文档序） ---
    const nTerms = termRaw.length;
    const postStart = new Int32Array(nTerms + 1);
    let total = 0;
    for (let t = 0; t < nTerms; t++) { postStart[t] = total; total += df[t]; }
    postStart[nTerms] = total;

    const postDoc = new Int32Array(total);
    const postTf = new Uint16Array(total * this.nF);
    const cursor = new Int32Array(nTerms);
    for (let k = 0; k < seqN; k++) {
      const tid = seqTid[k];
      const pos = postStart[tid] + cursor[tid]++;
      postDoc[pos] = seqDoc[k];
      const sbase = k * this.nF, pbase = pos * this.nF;
      for (let fi = 0; fi < this.nF; fi++) {
        const v = seqTf[sbase + fi];
        postTf[pbase + fi] = v > 65535 ? 65535 : (v < 0 ? 0 : Math.round(v));
      }
    }

    // --- idf + 平均字段长度 ---
    const idf = new Float32Array(nTerms);
    for (let t = 0; t < nTerms; t++) {
      const d = df[t];
      idf[t] = Math.log(1 + (this.n - d + 0.5) / (d + 0.5));
    }
    const avgLen = new Float32Array(this.nF);
    for (let fi = 0; fi < this.nF; fi++) {
      let s = 0;
      for (let i = 0; i < this.n; i++) s += docLen[i * this.nF + fi];
      avgLen[fi] = (s / this.n) || 1;
    }

    this.terms = termRaw;
    this._mapAscii = mapAscii;
    this._mapUni = mapUni;
    this._mapBi = mapBi;
    this._termW = Float64Array.from(termW);   // Float64：权重必须与旧实现逐位一致（Float32 的 0.35 会掉 1e-8）
    this._termMap = null;          // 惰性构建（旧 API：带前缀的 词 -> tid）
    this.postStart = postStart;
    this.postDoc = postDoc;
    this.postTf = postTf;
    this.idf = idf;
    this.docLen = docLen;
    this.avgLen = avgLen;
    this.totalPostings = total;
    this.buildMs = Date.now() - t0;
    this.lastSearchMs = 0;
    this.lastQueryTerms = 0;
    this.lastMatched = 0;
  }

  /** 兼容旧 API：带前缀的 token（'a:word' / '1:字' / '2:二字'）-> 词号。惰性构建。 */
  get termMap() {
    if (!this._termMap) {
      const m = new Map();
      for (const [word, tid] of this._mapAscii) m.set('a:' + word, tid);
      for (const [code, tid] of this._mapUni) m.set('1:' + String.fromCharCode(code), tid);
      for (const [key, tid] of this._mapBi) {
        m.set('2:' + String.fromCharCode((key >>> 16) & 0xffff, key & 0xffff), tid);
      }
      this._termMap = m;
    }
    return this._termMap;
  }

  /** 按带前缀的 token 查词号（'a:word' / '1:字' / '2:二字'） */
  _tidOfPrefixed(t) {
    const c0 = t.charCodeAt(0);
    if (c0 === 97) return this._mapAscii.get(t.slice(2));   // 'a:word'
    if (c0 === 49) return this._mapUni.get(t.charCodeAt(2));  // '1:字'
    return this._mapBi.get((t.charCodeAt(2) << 16) | t.charCodeAt(3)); // '2:二字'
  }

  /**
   * BM25 检索，返回 [{idx, score}] 按 score 降序
   *
   * 查询侧刻意继续用旧 tokenize()：它给出的 token 顺序 = 旧实现 Set 的插入顺序，
   * 累加顺序一致 → 浮点求和顺序一致 → 分数与旧实现**逐位相同**（不是「近似相同」）。
   * 查询很短，这点分配开销可忽略；建索引侧才用零分配的 scanTokens。
   */
  search(query, topN = 50) {
    const t0 = Date.now();
    const qTerms = new Set(tokenize(query));
    const scores = new Float64Array(this.n);
    const nF = this.nF;

    for (const t of qTerms) {
      const tid = this._tidOfPrefixed(t);
      if (tid === undefined || tid === null) continue;
      const idf = this.idf[tid];
      if (idf <= 0) continue;
      const tw = this._termW[tid];
      const start = this.postStart[tid], end = this.postStart[tid + 1];
      for (let p = start; p < end; p++) {
        const d = this.postDoc[p];
        let s = 0;
        const base = p * nF;
        for (let fi = 0; fi < nF; fi++) {
          const c = this.postTf[base + fi];
          if (!c) continue;
          const dl = this.docLen[d * nF + fi];
          s += FIELD_W[fi] * (c * (K1 + 1)) / (c + K1 * (1 - B + B * dl / this.avgLen[fi]));
        }
        if (s) scores[d] += idf * tw * s;
      }
    }

    const out = [];
    for (let i = 0; i < this.n; i++) if (scores[i] > 0) out.push({ idx: i, score: scores[i] });
    out.sort((a, b) => b.score - a.score);
    this.lastSearchMs = Date.now() - t0;
    this.lastQueryTerms = qTerms.size;
    this.lastMatched = out.length;
    return out.slice(0, topN);
  }

  stats() {
    const bytes = this.postDoc.byteLength + this.postTf.byteLength +
                  this.postStart.byteLength + this.idf.byteLength + this.docLen.byteLength;
    return {
      docs: this.n, terms: this.terms.length, postings: this.totalPostings,
      buildMs: this.buildMs, memMB: +((bytes / 1048576).toFixed(1)),
    };
  }
}

/* -------------------- 向量层（可选） -------------------- */
/**
 * Ark / OpenAI 兼容 embedding 客户端。三种端点差异都在这处理：
 *   1) URL：Base 可能已经是完整端点（如 .../api/v3/embeddings/multimodal）。
 *      再拼一次 /embeddings 会得到 .../embeddings/multimodal/embeddings，
 *      Ark 对未知路径返回【误导性的 HTTP 500】而不是 404（2026-09-13 实际踩到）。
 *   2) 响应：标准端点 data:[{embedding,index}]；多模态端点 data:{embedding}（对象，非数组）。
 *   3) 批量：多模态端点把 input 当成【一个文档】，无论多少 part 都只返回 1 个向量 → 不支持批量。
 * 形态自动探测并记忆，只试错一次。
 */
function createEmbedder({ base, model, apiKey, timeoutMs = 20000, inputMode = 'auto' }) {
  const rawBase = String(base || '').replace(/\/+$/, '');
  const url = /\/embeddings(\/|$)/.test(rawBase) ? rawBase : rawBase + '/embeddings';
  const isMultimodal = /\/embeddings\/multimodal$/.test(url);

  // 多模态端点：input 必须是 [{type:'text',text}]，且一次只吃一个文档
  let resolvedMode = inputMode !== 'auto' ? inputMode : (isMultimodal ? 'object' : null);
  const singleInput = isMultimodal;
  let _dim = 0;

  async function callOnce(texts, mode) {
    const input = mode === 'object' ? texts.map(t => ({ type: 'text', text: t })) : texts;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
        body: JSON.stringify({ model, input }),
        signal: ctrl.signal,
      });
      const txt = await r.text();
      let d = null; try { d = JSON.parse(txt); } catch (_) {}
      if (!r.ok) {
        const msg = (d && (d.error?.message || d.message)) || txt.slice(0, 200);
        const err = new Error('embed ' + r.status + ': ' + msg);
        err.status = r.status;
        throw err;
      }
      // 兼容两种响应结构
      let vecs;
      if (Array.isArray(d?.data)) {
        vecs = d.data.slice().sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).map(x => x.embedding);
      } else if (d?.data && Array.isArray(d.data.embedding)) {
        vecs = [d.data.embedding];   // 多模态端点
      } else {
        vecs = [];
      }
      if (!vecs.length || !Array.isArray(vecs[0])) {
        throw new Error('embed: 响应里没有向量（结构不符）: ' + txt.slice(0, 160));
      }
      _dim = vecs[0].length;
      return { vecs, usage: d.usage || null };
    } finally { clearTimeout(timer); }
  }

  return {
    model,
    singleInput,
    get mode() { return resolvedMode || inputMode; },
    get dim() { return _dim; },
    get url() { return url; },
    async embed(texts) {
      // 单文档端点：逐个调用（调用方要快就自己并发）
      if (singleInput && texts.length > 1) {
        const out = [];
        let usage = null;
        for (const t of texts) {
          const r = await callOnce([t], resolvedMode || 'object');
          out.push(r.vecs[0]);
          usage = r.usage || usage;
        }
        return { vecs: out, usage };
      }
      if (resolvedMode) return callOnce(texts, resolvedMode);
      try {
        const r = await callOnce(texts, 'string');
        resolvedMode = 'string';
        return r;
      } catch (e) {
        // 400/404 可能是 input 形态不对（多模态模型要对象数组）→ 换形态重试一次
        if (e.status === 400 || e.status === 404) {
          const r = await callOnce(texts, 'object');
          resolvedMode = 'object';
          return r;
        }
        throw e;
      }
    },
  };
}

/** 余弦相似度 */
function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  const den = Math.sqrt(na) * Math.sqrt(nb);
  return den ? dot / den : 0;
}

/** 向量检索：对内存中的矩阵做全量余弦（3864 × dim 在 ~10ms 量级） */
function vectorSearch(queryVec, matrix, dim, topN = 50) {
  // 维度不符（典型原因：换了 embedding 模型但索引没重建）→ 直接返回空。
  // 不加这道闸的后果很隐蔽：q[j] 越界取到 undefined → 分数 NaN → `if (den)` 判假
  // → 一条都不 push → 调用方只看到"向量层没结果"，于是静默退化成纯 BM25，查不出原因。
  // 2026-09-13 实际踩到：admin 面板换成 qwen(1024) 后索引还是豆包(2048)，语义检索静默失效。
  if (!queryVec || queryVec.length !== dim) return [];
  const n = Math.floor(matrix.length / dim);
  const out = [];
  for (let i = 0; i < n; i++) {
    const off = i * dim;
    let dot = 0, na = 0, nb = 0;
    for (let j = 0; j < dim; j++) {
      const v = matrix[off + j];
      const q = queryVec[j];
      dot += q * v; na += q * q; nb += v * v;
    }
    const den = Math.sqrt(na) * Math.sqrt(nb);
    if (den) out.push({ idx: i, score: dot / den });
  }
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, topN);
}

/**
 * RRF 融合 BM25 与向量结果。任一为空则退化为另一个。
 * @returns {Array<{idx:number, score:number}>} 降序
 */
function fuseRRF(bm25Hits, vecHits, { wBm25 = 1.0, wVec = 1.0, topN = 50 } = {}) {
  if (!bm25Hits.length && !vecHits.length) return [];
  if (!vecHits.length) return bm25Hits.slice(0, topN);
  if (!bm25Hits.length) return vecHits.slice(0, topN);
  const acc = new Map();
  bm25Hits.forEach((h, r) => acc.set(h.idx, (acc.get(h.idx) || 0) + wBm25 / (RRF_K + r + 1)));
  vecHits.forEach((h, r) => acc.set(h.idx, (acc.get(h.idx) || 0) + wVec / (RRF_K + r + 1)));
  return [...acc.entries()]
    .map(([idx, score]) => ({ idx, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

/* -------------------- 自测 -------------------- */
function selftest() {
  const docs = [
    { id: 'a', intro: '让纯文本模型也能看懂图片，把截图交给视觉模型分析', repo: 'x/dsh-vision', description: 'vision for text models', name: 'dsh-vision', catText: '视觉与多媒体' },
    { id: 'b', intro: '统计 DeepSeek API 的 token 用量与余额', repo: 'x/dsh-token-usage', description: 'token usage stats', name: 'dsh-token-usage', catText: '用量与计费' },
    { id: 'c', intro: '在 Web 界面右下角养一只桌面宠物鲸鱼，可投喂', repo: 'x/dsh-pet', description: 'desktop pet', name: 'dsh-pet', catText: '桌宠与娱乐' },
    { id: 'd', intro: '自动压缩上下文以节省 token 消耗', repo: 'x/dsh-compact', description: 'context compressor', name: 'dsh-compact', catText: '会话与上下文' },
  ];
  const idx = new BM25Index(docs);
  console.log('selftest stats:', JSON.stringify(idx.stats()));

  const cases = [
    ['看图识图', 'a'],
    ['让 AI 看见图片', 'a'],
    ['token 用量', 'b'],
    ['节省 token', 'd'],
    ['桌面宠物', 'c'],
  ];
  let pass = 0;
  for (const [q, expect] of cases) {
    const hits = idx.search(q, 3);
    const top = hits[0] ? docs[hits[0].idx].id : null;
    const ok = top === expect;
    if (ok) pass++;
    console.log(`  ${ok ? '✓' : '✗'} "${q}" -> top=${top} (期望 ${expect})  hits=${hits.length}  ${idx.lastSearchMs}ms`);
  }

  const bm = idx.search('token', 4);
  const fake = [{ idx: 2, score: 0.9 }, { idx: 1, score: 0.8 }];
  const fused = fuseRRF(bm, fake, { topN: 4 });
  console.log('  RRF fuse:', fused.map(f => docs[f.idx].id + ':' + f.score.toFixed(5)).join('  '));
  console.log('  RRF 仅 BM25 fallback 长度:', fuseRRF(bm, [], { topN: 4 }).length);
  console.log('  RRF 仅向量 fallback 长度:', fuseRRF([], fake, { topN: 4 }).length);
  console.log('  RRF 双空:', fuseRRF([], [], {}).length);

  console.log('  tokenize("看图识图 v2"):', tokenize('看图识图 v2').join(' '));
  console.log(`\nselftest: ${pass}/${cases.length} passed`);
  return pass === cases.length;
}

export {
  BM25Index, tokenize, createEmbedder, cosine, vectorSearch, fuseRRF, FIELDS, FIELD_W,
};
