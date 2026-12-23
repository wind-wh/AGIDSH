/**
 * 评测报告英文层：把 seed/eval-en 的译文叠加到数据库读出的中文报告上。
 * 只覆盖叙述字段（结论、理由、测试任务、门槛备注等），分数/星级/编号一律沿用 base 的计算结果，
 * 避免译文文件与数据库出现评分漂移；译文缺失时回退中文并标记 translationMissing。
 */
import { EVAL_EN } from "../../data/eval-en";

function overlay(base, en) {
  if (!base || !en) return base;
  const r = structuredClone(base);
  const s = (v, fb) => (typeof v === "string" ? v : fb);
  r.license = s(en.license, r.license || "");
  r.environment = s(en.environment, r.environment || "");
  if (typeof en.dshVersion === "string" && en.dshVersion) r.dshVersion = en.dshVersion;
  if (typeof en.commit === "string" && en.commit) r.commit = en.commit;
  if (Array.isArray(en.evaluators)) r.evaluators = en.evaluators;
  r.summary = s(en.summary, r.summary || "");
  r.userSummary = s(en.userSummary, r.userSummary || "");
  r.pros = Array.isArray(en.pros) ? en.pros : r.pros;
  r.cons = Array.isArray(en.cons) ? en.cons : r.cons;
  r.fitFor = Array.isArray(en.fitFor) ? en.fitFor : r.fitFor;
  r.notFitFor = Array.isArray(en.notFitFor) ? en.notFitFor : r.notFitFor;
  r.advice = s(en.advice, r.advice || "");
  if (Array.isArray(r.alternatives) && Array.isArray(en.alternatives)) {
    r.alternatives.forEach((a, i) => {
      if (a && en.alternatives[i]) a.name = en.alternatives[i].name ?? a.name;
    });
  }
  // R-02 结论卡：verdict 是枚举沿用中文层，maxCost 与必答六项按字段覆盖（缺字段回退中文）
  if (en.conclusion && typeof en.conclusion === "object") {
    const bc = r.conclusion && typeof r.conclusion === "object" ? r.conclusion : {};
    const ec = en.conclusion;
    r.conclusion = {
      ...bc,
      ...ec,
      verdict: bc.verdict || ec.verdict,
      six: { ...(bc.six || {}), ...(ec.six || {}) },
    };
  }
  if (r.gate && en.gate) {
    if (typeof en.gate.note === "string") r.gate.note = en.gate.note;
    if (Array.isArray(r.gate.items) && Array.isArray(en.gate.items)) {
      r.gate.items.forEach((gi, i) => {
        if (gi && en.gate.items[i] && typeof en.gate.items[i].note === "string") gi.note = en.gate.items[i].note;
      });
    }
  }
  if (r.dimensions && en.dimensions) {
    for (const [dk, dv] of Object.entries(en.dimensions)) {
      const target = r.dimensions[dk];
      if (!target || !dv) continue;
      if (typeof dv.reason === "string") target.reason = dv.reason;
      if (typeof dv.userReason === "string") target.userReason = dv.userReason;
      if (target.items && dv.items) {
        for (const [ik, iv] of Object.entries(dv.items)) {
          const ti = target.items[ik];
          if (!ti || !iv) continue;
          if (typeof iv.reason === "string") ti.reason = iv.reason;
          if (typeof iv.userReason === "string") ti.userReason = iv.userReason;
          if (Array.isArray(ti.evidence) && Array.isArray(iv.evidence)) {
            ti.evidence.forEach((e, i) => {
              const te = iv.evidence[i];
              if (!e || !te) return;
              if (typeof te.label === "string") e.label = te.label;
              if (typeof te.quote === "string") e.quote = te.quote;
            });
          }
        }
      }
    }
  }
  if (Array.isArray(r.tests) && Array.isArray(en.tests)) {
    r.tests.forEach((t, i) => {
      if (t && en.tests[i] && typeof en.tests[i].task === "string") t.task = en.tests[i].task;
    });
  }
  r.lang = "en";
  return r;
}

/** 返回英文版报告（base 为 getPublishedByCode 的结果）；无译文时回退中文并标记。 */
export function englishReport(base) {
  if (!base) return null;
  const en = EVAL_EN[base.evalCode];
  if (!en) return { ...base, lang: "en", translationMissing: true };
  return overlay(base, en);
}
