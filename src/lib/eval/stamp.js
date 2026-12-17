/**
 * TRACE-DSH 圆形等级印章（纯 ESM，无依赖；站点 SSR 与徽章生成器共用同一份实现）。
 *
 * 等级用「总分 + 星级」表达：亮星数 = 星级（5★–1★，0★ 未评级），
 * 不使用字母等级或推荐语。配色为稀有度阶梯：
 *   0★ 白 / 1★ 绿 / 2★ 蓝 / 3★ 紫 / 4★ 金 / 5★ 炫彩（光谱渐变，唯一实心面）。
 *
 * 用法：
 *   roundStampSvg({ stars: 3, total: 3.6, code: "AGIDSH-E-2026-0010" })  // 具体评测（详情页水印章）
 *   roundStampSvg({ stars: 3, mode: "level" })                            // 等级模板（无分数）
 * 返回 SVG 字符串（viewBox 200×200，直径 200）。
 */

const DEEP = "#142b47";
const WHITE = "#ffffff";
const PALE = "#a0c4e8";
const FONT = "'JetBrains Mono','Noto Sans SC','Microsoft YaHei',ui-monospace,Consolas,monospace";

/** 星级配色（5★ 为炫彩渐变，由 holoDefs 生成） */
const STAR_COLOR = { 5: null, 4: "#fbbf24", 3: "#c084fc", 2: "#60a5fa", 1: "#4ade80", 0: WHITE };
const COLOR_NAME = { 5: "炫彩", 4: "金色", 3: "紫色", 2: "蓝色", 1: "绿色", 0: "白色" };
/** 章面中心显示的紧凑区间（无空格，保证圆内不挤） */
export const STAMP_RANGES = {
  5: "4.5–5.0",
  4: "4.0–4.4",
  3: "3.5–3.9",
  2: "3.0–3.4",
  1: "<3.0",
  0: "—",
};
const HOLO_STOPS = [
  ["0%", "#ff8fab"],
  ["25%", "#ffd166"],
  ["50%", "#7ef0b2"],
  ["75%", "#6cc6ff"],
  ["100%", "#c79bff"],
];

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (n) => String(Math.round(Number(n) * 100) / 100);
const f1 = (v) => (v == null || !Number.isFinite(Number(v)) ? null : Number(v).toFixed(1));

function charW(ch) {
  const c = ch.codePointAt(0);
  if (c >= 0x2e80 && c <= 0x9fff) return 1.0;
  if (c >= 0xac00 && c <= 0xd7af) return 1.0;
  if (c >= 0xf900 && c <= 0xfaff) return 1.0;
  if (c >= 0xff00 && c <= 0xffef) return 1.0;
  if (c >= 0x3000 && c <= 0x303f) return 1.0;
  return 0.6;
}
function tw(str, fs, ls = 0) {
  const chars = [...String(str)];
  let w = 0;
  for (const ch of chars) w += charW(ch) * fs;
  return w + Math.max(0, chars.length - 1) * ls;
}

function starPath(cx, cy, R, r, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    const rr = i % 2 === 0 ? R : r;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return pts.map((p, i) => (i ? "L" : "M") + fmt(p[0]) + " " + fmt(p[1])).join(" ") + " Z";
}

function starRow(x, y, size, on, color, opts = {}) {
  const { gap = size * 0.18, off = "rgba(255,255,255,0.34)", offWidth = 1.2 } = opts;
  const R = size * 0.52;
  const r = R * 0.4;
  let s = "";
  for (let i = 0; i < 5; i++) {
    const cx = x + i * (size + gap) + size / 2;
    const cy = y + size / 2 + size * 0.055;
    const d = starPath(cx, cy, R, r, 5);
    if (i < on) s += `<path d="${d}" fill="${color}"/>`;
    else s += `<path d="${d}" fill="none" stroke="${off}" stroke-width="${offWidth}" stroke-linejoin="miter"/>`;
  }
  return s;
}

/**
 * @param {object} opts
 * @param {number} opts.stars 0–5
 * @param {number|null} [opts.total] 综合分（0–5）；提供且 mode!="level" 时中心显示数字
 * @param {string} [opts.code] 评测编号（如 AGIDSH-E-2026-0010），章内显示 NO.0010
 * @param {"eval"|"level"} [opts.mode] eval=具体评测章；level=等级模板章
 * @param {string} [opts.uid] SVG 内部 id 前缀（同页多枚时保持唯一）
 */
export function roundStampSvg(opts = {}) {
  const n = Number(opts.stars);
  const stars = Number.isInteger(n) && n >= 0 && n <= 5 ? n : 0;
  const mode = opts.mode === "level" ? "level" : "eval";
  const uid = String(opts.uid || "trace-stamp").replace(/[^a-zA-Z0-9_-]/g, "") || "trace-stamp";
  const score = f1(opts.total);
  const showScore = mode === "eval" && score != null;
  const holo = stars === 5;
  const tier = STAR_COLOR[stars];
  const ink = holo ? DEEP : tier; // 星级主墨色（5★ 在炫彩底上用深蓝）
  const ring = holo ? DEEP : tier;
  const microInk = holo ? "rgba(20,43,71,0.72)" : "rgba(160,196,232,0.72)";

  // 章面主文字
  const range = STAMP_RANGES[stars] || STAMP_RANGES[0];
  const short = String(opts.code || "").match(/(\d{4})$/)?.[1] || "";
  const topText = stars === 0 ? "TRACE-DSH · 未评级" : mode === "level" ? "TRACE-DSH · 等级圆章" : "TRACE-DSH · L1 实测定稿";
  const bottomText = "证据 · 复现 · AGIDSH.COM";
  const aria =
    stars === 0
      ? "TRACE-DSH 未评级圆章"
      : mode === "level"
        ? `TRACE-DSH 等级圆章 · ${stars} 星 · ${COLOR_NAME[stars]} · ${range}`
        : `TRACE-DSH 实测圆印章 · ${score != null ? score + " 分 · " : ""}${stars} 星 · ${COLOR_NAME[stars]}${short ? " · NO." + short : ""}`;

  const outerDash = stars === 1 ? "5 3.5" : stars === 0 ? "3 3" : "";
  const innerDash = stars <= 2 ? ' stroke-dasharray="2.5 3"' : "";
  const offStars = holo ? "rgba(20,43,71,0.35)" : stars === 0 ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)";

  const defs = [];
  defs.push(`<clipPath id="${uid}-clip"><circle cx="100" cy="100" r="97"/></clipPath>`);
  defs.push(
    `<pattern id="${uid}-g" width="8" height="8" patternUnits="userSpaceOnUse">` +
      `<path d="M8 0H0V8" fill="none" stroke="${holo ? "rgba(20,43,71,0.07)" : "rgba(255,255,255,0.05)"}" stroke-width="1"/></pattern>`
  );
  defs.push(`<path id="${uid}-arcT" d="M28 100 A72 72 0 0 1 172 100"/>`);
  defs.push(`<path id="${uid}-arcB" d="M172 100 A72 72 0 0 1 28 100"/>`);
  if (holo) {
    const stops = HOLO_STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
    defs.push(`<linearGradient id="${uid}-holo" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`);
  }

  let s = "";
  s += `<circle cx="100" cy="100" r="97" fill="${holo ? `url(#${uid}-holo)` : DEEP}"/>`;
  s += `<g clip-path="url(#${uid}-clip)">`;
  s += `<rect width="200" height="200" fill="url(#${uid}-g)"/>`;
  if (holo) {
    // 炫彩箔面斜光（与等级印章同一手法）
    s += `<path d="M0 132 L200 22 L200 52 L0 162 Z" fill="rgba(255,255,255,0.18)"/>`;
    s += `<path d="M0 174 L200 64 L200 77 L0 187 Z" fill="rgba(255,255,255,0.11)"/>`;
  }
  s += `</g>`;
  // 外圈：深蓝细边 + 星级色主环（二次轻印） + 内细环
  s += `<circle cx="100" cy="100" r="97" fill="none" stroke="${DEEP}" stroke-width="2"/>`;
  s += `<circle cx="100.7" cy="99.3" r="92.5" fill="none" stroke="${ring}" stroke-width="2.6" opacity="0.32"/>`;
  s += `<circle cx="100" cy="100" r="92.5" fill="none" stroke="${ring}" stroke-width="2.6"${outerDash ? ` stroke-dasharray="${outerDash}"` : ""}/>`;
  s += `<circle cx="100" cy="100" r="86.5" fill="none" stroke="${ring}" stroke-width="0.9" opacity="0.55"${innerDash}/>`;

  // 环形文字
  s += `<text font-size="10.2" font-weight="700" letter-spacing="1.3" fill="${holo ? DEEP : WHITE}" fill-opacity="0.95">` +
    `<textPath href="#${uid}-arcT" xlink:href="#${uid}-arcT" startOffset="50%" text-anchor="middle">${esc(topText)}</textPath></text>`;
  s += `<text font-size="9.2" font-weight="600" letter-spacing="1.1" fill="${ink}" fill-opacity="0.92">` +
    `<textPath href="#${uid}-arcB" xlink:href="#${uid}-arcB" startOffset="50%" text-anchor="middle">${esc(bottomText)}</textPath></text>`;

  // 左右分隔四角星
  for (const cx of [28, 172]) {
    s += `<path d="${starPath(cx, 100, 3.8, 1.15, 4, -90)}" fill="${ring}"/>`;
  }

  // 中心徽章圆
  s += `<circle cx="100" cy="100" r="58" fill="${holo ? "rgba(20,43,71,0.05)" : "rgba(255,255,255,0.035)"}" stroke="${ring}" stroke-opacity="${holo ? "0.45" : "0.5"}" stroke-width="1"/>`;

  // 五颗星
  const stSize = 13.5;
  const stGap = 2.2;
  const rowW = 5 * stSize + 4 * stGap;
  const rowY = showScore || stars === 0 ? 64 : 66;
  s += starRow((200 - rowW) / 2, rowY, stSize, stars, ink, {
    gap: stGap,
    off: offStars,
    offWidth: 1.25,
  });

  if (stars === 0) {
    // 未评级：中心写「未评级」
    s += `<text x="100" y="118" font-size="26" font-weight="800" fill="${WHITE}" text-anchor="middle" letter-spacing="1">未评级</text>`;
    s += `<text x="100" y="134" font-size="7.2" font-weight="700" fill="${microInk}" text-anchor="middle" letter-spacing="1.6">NOT RATED</text>`;
  } else if (showScore) {
    // 具体评测章：编号 + 大分数 + 区间
    if (short) {
      s += `<text x="100" y="57" font-size="6.6" font-weight="700" fill="${microInk}" text-anchor="middle" letter-spacing="1.1">NO.${short}</text>`;
    }
    const fs = 38;
    const ls = -0.5;
    const scoreW = tw(score, fs, ls);
    const suffix = "/ 5";
    const sfs = 9.5;
    const sw = tw(suffix, sfs, 0.2);
    const totalW = scoreW + 3 + sw;
    const x0 = 100 - totalW / 2;
    s += `<text x="${fmt(x0 + (ls ? -ls : 0))}" y="115" font-size="${fs}" font-weight="800" fill="${ink}" letter-spacing="${ls}">${esc(score)}</text>`;
    s += `<text x="${fmt(x0 + scoreW + 3)}" y="115" font-size="${sfs}" font-weight="600" fill="${ink}" fill-opacity="0.78">${esc(suffix)}</text>`;
    s += `<text x="100" y="132" font-size="7.8" font-weight="700" fill="${ink}" fill-opacity="0.9" text-anchor="middle" letter-spacing="0.8">${esc(range)}</text>`;
  } else {
    // 等级模板章：中心大区间 + 评级
    const fs = range.length >= 6 ? 21 : 25;
    s += `<text x="100" y="117" font-size="${fs}" font-weight="800" fill="${ink}" text-anchor="middle" letter-spacing="0.4">${esc(range)}</text>`;
    s += `<text x="100" y="135" font-size="7.2" font-weight="700" fill="${microInk}" text-anchor="middle" letter-spacing="1.1">RATING ${stars} / 5</text>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="${esc(aria)}" font-family="${FONT}">` +
    `<title>${esc(aria)}</title><defs>${defs.join("")}</defs>${s}</svg>`
  );
}

export default { roundStampSvg, STAMP_RANGES };
