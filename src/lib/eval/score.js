/**
 * TRACE-DSH 评测算分（纯 ESM，无依赖；Astro / seed 脚本 / node:test 三处共用）。
 * 规则：单项 0–5（null=未评，不进分母）；维度分=子项均值；总分=五维等权均值；
 * 封顶：gate.cap != null 时 total = min(总分, cap)；星级按最终分（1 位小数）判定。
 * 等级只以「总分 + 星级」表达（0★ 未评级，1★–5★），不使用字母等级或推荐语。
 * 入参里的 total / stars / capped 一律忽略，只信 dimensions + gate.cap。
 */
export const METHOD = "TRACE-DSH v1.0";

export const DIMS = ["trust", "reliability", "adaptability", "convention", "effectiveness"];

export const DIM_LABELS = {
  trust: { letter: "T", nameZh: "Trust 可信任度", nameEn: "Trust", questionZh: "能不能放心用？", questionEn: "Can I trust it?" },
  reliability: { letter: "R", nameZh: "Reliability 可靠性", nameEn: "Reliability", questionZh: "能不能稳定用？", questionEn: "Does it work reliably?" },
  adaptability: { letter: "A", nameZh: "Adaptability 适用性", nameEn: "Adaptability", questionZh: "该不该在这个场景用？", questionEn: "Is it the right fit?" },
  convention: { letter: "C", nameZh: "Convention 规范性", nameEn: "Convention", questionZh: "能不能被理解、维护、复用？", questionEn: "Can it be understood and maintained?" },
  effectiveness: { letter: "E", nameZh: "Effectiveness 有效性", nameEn: "Effectiveness", questionZh: "用了以后问题真的解决了吗？", questionEn: "Does it actually solve the problem?" },
};

export const ITEMS = {
  trust: ["scan", "permission", "supplyChain", "domestic"],
  reliability: ["install", "stability", "errorHandling", "reversibility"],
  adaptability: ["boundary", "trigger", "ioClarity", "scenarioMatch"],
  convention: ["structure", "docs", "progressive", "versioning"],
  effectiveness: ["completion", "gain", "cost", "delight"],
};

export const ITEM_LABELS = {
  scan: "安全扫描", permission: "最小权限", supplyChain: "供应链", domestic: "国内可用与中文",
  install: "安装与兼容", stability: "稳定与一致", errorHandling: "异常处理", reversibility: "卸载与恢复",
  boundary: "能力边界", trigger: "触发精确度", ioClarity: "输入输出清晰", scenarioMatch: "场景匹配",
  structure: "结构与元数据", docs: "文档质量", progressive: "渐进式披露", versioning: "版本与变更",
  completion: "任务完成质量", gain: "体验增益", cost: "成本效率", delight: "惊喜感",
};

export const ITEM_LABELS_EN = {
  scan: "Security scan", permission: "Least privilege", supplyChain: "Supply chain", domestic: "China availability & Chinese",
  install: "Install & compatibility", stability: "Stability & consistency", errorHandling: "Error handling", reversibility: "Uninstall & recovery",
  boundary: "Capability boundaries", trigger: "Trigger precision", ioClarity: "I/O clarity", scenarioMatch: "Scenario fit",
  structure: "Structure & metadata", docs: "Documentation", progressive: "Progressive disclosure", versioning: "Versioning & changes",
  completion: "Task completion", gain: "Experience gain", cost: "Cost efficiency", delight: "Delight",
};

/** 星级阈值：5★ ≥ 4.5 / 4★ ≥ 4.0 / 3★ ≥ 3.5 / 2★ ≥ 3.0 / 1★ < 3.0；无分 = 未评级（null，展示为 0★） */
export const STAR_THRESHOLDS = { 5: 4.5, 4: 4.0, 3: 3.5, 2: 3.0 };

/** 四舍五入到 1 位小数（半进位方向定死：x.x5 -> 进）。1e-9 抵消二进制浮点误差。 */
export function round1(n) {
  if (n == null || !Number.isFinite(Number(n))) return null;
  return Math.round((Number(n) + 1e-9) * 10) / 10;
}

/** 综合分 → 星级（1–5）；null/非法返回 null（未评级） */
export function starsOf(total) {
  if (total == null || !Number.isFinite(Number(total))) return null;
  if (total >= STAR_THRESHOLDS[5]) return 5;
  if (total >= STAR_THRESHOLDS[4]) return 4;
  if (total >= STAR_THRESHOLDS[3]) return 3;
  if (total >= STAR_THRESHOLDS[2]) return 2;
  return 1;
}

function itemScore(v) {
  if (v == null) return null;
  const s = typeof v === "object" ? v.score : v;
  if (s == null || s === "" || !Number.isFinite(Number(s))) return null;
  const n = Number(s);
  if (n < 0 || n > 5) return null;
  return n;
}

/**
 * @param {object} report 需含 dimensions（5 维 × 4 子项，子项为 {score} 或数字）与 gate.cap
 * @returns {{dims: Record<string, number|null>, total: number|null, rawTotal: number|null, stars: number|null, capped: boolean, cap: number|null}}
 */
export function computeScores(report) {
  const src = report && report.dimensions ? report.dimensions : {};
  const dims = {};
  const dimScores = [];
  for (const dim of DIMS) {
    const items = (src[dim] && src[dim].items) || {};
    const vals = [];
    for (const key of ITEMS[dim]) {
      const s = itemScore(items[key]);
      if (s != null) vals.push(s);
    }
    if (!vals.length) {
      dims[dim] = null;
    } else {
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      dims[dim] = round1(avg);
      // 总分取「展示出来的维度分（1 位小数）」的等权均值，保证页面加总一致（4.5+4.0+4.3+4.1+4.3 → 4.2）
      dimScores.push(dims[dim]);
    }
  }
  if (!dimScores.length) {
    return { dims, total: null, rawTotal: null, stars: null, capped: false, cap: null };
  }
  const rawAvg = dimScores.reduce((a, b) => a + b, 0) / dimScores.length;
  const rawTotal = round1(rawAvg);
  const rawCap = report && report.gate ? report.gate.cap : null;
  const cap = rawCap == null || rawCap === "" || !Number.isFinite(Number(rawCap)) ? null : Number(rawCap);
  let total = rawTotal;
  if (cap != null) total = round1(Math.min(rawAvg, cap));
  const capped = cap != null && rawAvg > cap;
  return { dims, total, rawTotal, stars: starsOf(total), capped, cap: cap == null ? null : round1(cap) };
}

export default { computeScores, starsOf, round1, DIMS, DIM_LABELS, ITEMS, ITEM_LABELS, ITEM_LABELS_EN, STAR_THRESHOLDS, METHOD };
