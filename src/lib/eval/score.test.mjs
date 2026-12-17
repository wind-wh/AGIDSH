import { test } from "node:test";
import assert from "node:assert/strict";
import { computeScores, starsOf, round1, DIMS, ITEMS } from "./score.js";

function mk(itemValue, opts = {}) {
  const dimensions = {};
  for (const d of DIMS) {
    dimensions[d] = { items: {} };
    for (const k of ITEMS[d]) dimensions[d].items[k] = { score: itemValue };
  }
  return { dimensions, gate: { cap: opts.cap ?? null } };
}

test("E01 20 项全 5.0 -> total 5.0 / 5★ / not capped", () => {
  const r = computeScores(mk(5));
  assert.equal(r.total, 5);
  assert.equal(r.stars, 5);
  assert.equal(r.capped, false);
});

test("E02 维度四舍五入：4.5/4.5/4.0/4.0 -> 4.3；round1(4.25)=4.3", () => {
  assert.equal(round1(4.25), 4.3);
  const rep = mk(4);
  rep.dimensions.trust.items = { scan: { score: 4.5 }, permission: { score: 4.5 }, supplyChain: { score: 4 }, domestic: { score: 4 } };
  const r = computeScores(rep);
  assert.equal(r.dims.trust, 4.3);
});

test("E03 原始 4.6 + cap 3.0 -> total 3.0 / 2★ / capped", () => {
  const r = computeScores(mk(4.6, { cap: 3.0 }));
  assert.equal(r.total, 3);
  assert.equal(r.stars, 2);
  assert.equal(r.capped, true);
});

test("E04 原始 3.8 + cap 3.5 -> total 3.5 / 3★", () => {
  const r = computeScores(mk(3.8, { cap: 3.5 }));
  assert.equal(r.total, 3.5);
  assert.equal(r.stars, 3);
  assert.equal(r.capped, true);
});

test("E05 null 不进分母：trust 3 项有分 + 1 项 null -> 其余 3 项均值", () => {
  const rep = mk(4.5);
  rep.dimensions.trust.items.scan = { score: null };
  const r = computeScores(rep);
  assert.equal(r.dims.trust, 4.5);
  rep.dimensions.trust.items = { scan: { score: null }, permission: { score: 4 }, supplyChain: { score: 4 }, domestic: { score: 4 } };
  assert.equal(computeScores(rep).dims.trust, 4);
});

test("E06 入参 total/stars 被忽略：实算 3.2 -> 3.2 / 2★", () => {
  const rep2 = mk(3);
  rep2.dimensions.trust.items = { scan: { score: 4 }, permission: { score: 4 }, supplyChain: { score: 4 }, domestic: { score: 4 } };
  const withFake = { ...rep2, total: 5.0, stars: 5 };
  const r = computeScores(withFake);
  assert.equal(r.total, 3.2);
  assert.equal(r.stars, 2);
});

test("E07 全 null -> total null / stars null（不崩、不输出 0）", () => {
  const rep = mk(null);
  for (const d of DIMS) for (const k of ITEMS[d]) rep.dimensions[d].items[k] = { score: null };
  const r = computeScores(rep);
  assert.equal(r.total, null);
  assert.equal(r.stars, null);
  assert.equal(r.capped, false);
});

test("E08 边界：3.449 -> 3.4 / 2★；3.45 -> 3.5 / 3★", () => {
  assert.equal(round1(3.449), 3.4);
  assert.equal(starsOf(3.4), 2);
  assert.equal(round1(3.45), 3.5);
  assert.equal(starsOf(3.5), 3);
  assert.equal(starsOf(4.0), 4);
  assert.equal(starsOf(4.5), 5);
  assert.equal(starsOf(null), null);
});
