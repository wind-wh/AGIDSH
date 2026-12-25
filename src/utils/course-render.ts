import type { ScreenItem } from "../data/guide/course-unit";

export interface ImageInfo {
	src: string;
	width: number;
	height: number;
}

export function escHtml(s: unknown): string {
	return String(s ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

export const escAttr = escHtml;

export const TEMPLATE_LABEL_ZH: Record<string, string> = {
	Q1: "问答自测",
	T1: "沙盘推演",
	T2: "规则查询",
	T3: "概念归类",
	T4: "排错判断",
	T5: "界面热点",
};

export const ACT_LABEL_ZH: Record<string, string> = {
	"起": "起幕",
	"承": "承幕",
	"转": "转幕",
	"合": "合幕",
};

export const EVIDENCE_LABEL_ZH: Record<string, string> = {
	"official-doc": "官方文档",
	"official-source": "官方源码",
	"official-release": "官方发布记录",
	"site-db": "本站数据库",
	"local-run": "本地核对记录",
	"screenshot": "实机截图",
};

export const SURFACE_LABEL_ZH: Record<string, string> = {
	desktop: "桌面客户端",
	"web-cli": "Web UI / CLI",
	"python-sdk": "Python SDK",
	"index-service": "索引服务",
	cross: "跨形态通用",
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function renderQ1(b: Record<string, unknown>): string {
	const qs = (b.questions as Array<{ id: string; prompt: string; options: string[]; factId: string }>) || [];
	const checklist = Array.isArray(b.checklist) ? (b.checklist as string[]) : [];
	let out = `<div class="tpl-q1"><p class="t-progress" data-q1-progress>已答对 0 / ${qs.length} 题</p>`;
	if (checklist.length) {
		out += `<div class="checklist-box"><strong>核对清单</strong><ol class="step-list">` + checklist.map((c) => `<li>${escHtml(c)}</li>`).join("") + `</ol></div>`;
	}
	qs.forEach((q, qi) => {
		out += `<div class="q-block" data-q-block="${qi}"><p class="q-prompt"><span class="q-tag">题 ${qi + 1}</span>${escHtml(q.prompt)}</p><div class="opt-list">`;
		q.options.forEach((opt, oi) => {
			out += `<button type="button" class="opt-btn" data-q-idx="${qi}" data-opt-idx="${oi}"><span class="opt-letter">${LETTERS[oi] || oi + 1}</span><span>${escHtml(opt)}</span></button>`;
		});
		out += `</div><div class="q-feedback" role="status" aria-live="polite" hidden></div><div class="q-actions"><button type="button" class="btn btn-sm btn-ghost q-reset-btn">重新作答本题</button></div></div>`;
	});
	out += `</div>`;
	return out;
}

function renderT3(b: Record<string, unknown>): string {
	const groups = (b.groups as Array<{ id: string; label: string }>) || [];
	const items = (b.items as Array<{ id: string; label: string; groupId: string }>) || [];
	let out = `<div class="tpl-t3"><p class="t-progress" data-t3-progress>已正确归类 0 / ${items.length} 项</p><div class="t3-grid">`;
	for (const it of items) {
		out += `<div class="t3-item" data-item-id="${escAttr(it.id)}" data-correct-group="${escAttr(it.groupId)}"><p class="t3-label">${escHtml(it.label)}</p><div class="t3-btn-grid">`;
		for (const g of groups) {
			out += `<button type="button" class="btn btn-group" data-t3-group="${escAttr(g.id)}">${escHtml(g.label)}</button>`;
		}
		out += `</div><p class="t3-feedback" role="status" aria-live="polite">待归类</p></div>`;
	}
	out += `</div><div class="q-actions"><button type="button" class="btn btn-ghost btn-sm t3-reset-btn">重置归类</button></div></div>`;
	return out;
}

function findRule(b: Record<string, unknown>, vals: Record<string, string>) {
	const rules = (b.rules as Array<{ id: string; when: Record<string, string>; available: boolean; resultZh: string; actionZh?: string; factRef?: string }>) || [];
	return rules.find((r) => Object.keys(r.when).every((k) => r.when[k] === vals[k]));
}

function renderT2(b: Record<string, unknown>): string {
	const controls = (b.controls as Array<{ id: string; label: string; options: string[]; parentControlId?: string; optionsByParent?: Record<string, string[]> }>) || [];
	const labels = (b.optionLabels as Record<string, string>) || {};
	const labelOf = (v: string) => labels[v] || v;
	let out = `<div class="tpl-t2"><div class="t2-controls">`;
	const vals: Record<string, string> = {};
	for (const c of controls) {
		let opts = c.options || [];
		if (c.parentControlId && c.optionsByParent) {
			const pv = vals[c.parentControlId];
			opts = (pv && c.optionsByParent[pv]) || opts;
		}
		vals[c.id] = opts[0] || "";
		out += `<label class="ctrl-field"><span class="ctrl-label">${escHtml(c.label)}</span><select class="ctrl-select" data-ctrl-id="${escAttr(c.id)}" aria-label="${escAttr(c.label)}">`;
		for (const v of opts) {
			out += `<option value="${escAttr(v)}">${escHtml(labelOf(v))}</option>`;
		}
		out += `</select></label>`;
	}
	out += `</div>`;
	const rule = findRule(b, vals);
	const cls = rule ? (rule.available ? "t2-result res-ok" : rule.resultZh.indexOf("高风险") !== -1 ? "t2-result res-off bad" : "t2-result res-off") : "t2-result";
	out += `<div class="${cls}" role="status" aria-live="polite" data-rule-id="${escAttr(rule?.id || "")}">`;
	if (rule) {
		const badge = rule.available ? "当前组合：可按此方案处理" : rule.resultZh.indexOf("高风险") !== -1 ? "当前组合：不可逆高风险分支" : "当前组合：注意限制条件";
		out += `<span class="t2-badge">${escHtml(badge)}</span><p style="font-weight:600">${escHtml(rule.resultZh)}</p>`;
		if (rule.actionZh) out += `<p>${escHtml(rule.actionZh)}</p>`;
		if (rule.factRef) out += `<a class="fact-chip" href="#fact-${escAttr(rule.factRef)}">依据 ${escHtml(rule.factRef)}</a>`;
	}
	out += `</div></div>`;
	return out;
}

function renderT1(b: Record<string, unknown>): string {
	const states = (b.states as Array<{ id: string; label: string; desc?: string; metrics?: Record<string, string> }>) || [];
	const actions = (b.actions as Array<{ id: string; label: string; from: string | string[]; to: string; noteZh?: string }>) || [];
	const initId = String(b.initialStateId || states[0]?.id || "");
	const stMap: Record<string, (typeof states)[number]> = {};
	states.forEach((s) => { stMap[s.id] = s; });
	const init = stMap[initId] || states[0];
	const avail = actions.filter((a) => (Array.isArray(a.from) ? a.from.indexOf(init.id) !== -1 : a.from === init.id));
	let out = `<div class="tpl-t1" data-initial="${escAttr(init.id)}"><div class="t1-state-box" data-t1-state>`;
	out += `<p class="t1-state-label" data-t1-label>${escHtml(init.label)}</p><p class="t1-state-desc" data-t1-desc>${escHtml(init.desc || "")}</p><div data-t1-metrics>`;
	if (init.metrics) {
		out += `<div class="metric-grid">` + Object.keys(init.metrics).map((k) => `<div class="metric-cell"><span class="metric-k">${escHtml(k)}</span><span class="metric-v">${escHtml(init.metrics![k])}</span></div>`).join("") + `</div>`;
	}
	out += `</div></div><div class="t1-banner" data-t1-banner hidden></div>`;
	out += `<div class="t1-actions"><p class="muted">可执行动作：</p><div class="t1-act-list">`;
	for (const a of actions) {
		const fromStr = Array.isArray(a.from) ? JSON.stringify(a.from) : a.from;
		const isAvail = avail.some((x) => x.id === a.id);
		out += `<button type="button" class="btn t1-act-btn" data-act-id="${escAttr(a.id)}" data-act-from="${escAttr(fromStr)}" data-act-to="${escAttr(a.to)}"${isAvail ? "" : " hidden"}>${escHtml(a.label)}</button>`;
	}
	out += `</div><p class="t1-empty" data-t1-empty${avail.length === 0 ? "" : " hidden"}>当前状态无可继续动作，可点击「重置沙盘」重新演示。</p></div>`;
	out += `<div class="t1-toolbar"><button type="button" class="btn btn-secondary t1-back-btn" disabled>回退一步</button><button type="button" class="btn btn-ghost t1-reset-btn">重置沙盘</button></div>`;
	out += `<div class="t1-log-box"><p class="muted">操作轨迹：</p><ol class="t1-log" data-t1-log></ol></div>`;
	out += `<div class="t1-states-ref"><p class="muted">全部可达状态对照（静态参考）：</p><ul>`;
	for (const s of states) {
		const mtxt = s.metrics ? "（" + Object.keys(s.metrics).map((k) => `${k}：${s.metrics![k]}`).join("；") + "）" : "";
		out += `<li><strong>${escHtml(s.label)}</strong>${escHtml(s.desc ? "：" + s.desc : "")}${escHtml(mtxt)}</li>`;
	}
	out += `</ul></div></div>`;
	return out;
}

function renderT4(b: Record<string, unknown>): string {
	const scs = (b.scenarios as Array<{ id: string; title: string; symptom: string; options: Array<{ label: string; correct: boolean; explain: string }> }>) || [];
	let out = `<div class="tpl-t4"><p class="t-progress" data-t4-progress>已选对第一步的场景：0 / ${scs.length}</p>`;
	scs.forEach((sc) => {
		out += `<div class="t4-sc" data-sc-id="${escAttr(sc.id)}"><h5 class="t4-title">${escHtml(sc.title)}</h5><p class="t4-sym">${escHtml(sc.symptom)}</p><div class="opt-list">`;
		sc.options.forEach((o, oi) => {
			out += `<button type="button" class="opt-btn t4-opt" data-correct="${o.correct ? "1" : "0"}" data-explain="${escAttr(o.explain)}"><span class="opt-letter">${LETTERS[oi] || oi + 1}</span><span>${escHtml(o.label)}</span></button>`;
		});
		out += `</div><div class="t4-feedback q-feedback" role="status" aria-live="polite"></div></div>`;
	});
	out += `</div>`;
	return out;
}

function renderT5(b: Record<string, unknown>, imageMap: Record<string, ImageInfo>): string {
	const pts = (b.points as Array<{ id: string; n: number; label: string; x: number; y: number; text: string; factRef: string }>) || [];
	const key = String(b.imageKey || "");
	const img = imageMap[key];
	const first = pts[0];
	let out = `<div class="tpl-t5" data-active-point="${escAttr(first?.id || "")}">`;
	out += `<p class="t-progress" data-t5-progress>已查看热点 0 / ${pts.length}</p>`;
	out += `<p class="muted t5-scroll-hint">提示：小屏设备可在下方图片区域内左右滑动，编号热点与界面位置对应。</p>`;
	if (img) {
		out += `<div class="hotspot-stage"><div class="hotspot-inner"><img src="${escAttr(img.src)}" width="${img.width}" height="${img.height}" alt="${escAttr(String(b.alt || "界面热点导览图"))}" loading="lazy" decoding="async" />`;
		for (const p of pts) {
			out += `<button type="button" class="hotspot" style="left:${p.x}%;top:${p.y}%" data-point-id="${escAttr(p.id)}" aria-pressed="${first && p.id === first.id ? "true" : "false"}" aria-label="热点 ${p.n}：${escAttr(p.label)}">${p.n}</button>`;
		}
		out += `</div></div>`;
	}
	out += `<div class="hotspot-btn-grid">`;
	for (const p of pts) {
		out += `<button type="button" class="btn hotspot-list-btn" data-point-id="${escAttr(p.id)}" aria-pressed="${first && p.id === first.id ? "true" : "false"}"><span class="hot-n">${p.n}</span>${escHtml(p.label)}</button>`;
	}
	out += `</div>`;
	out += `<div class="hotspot-detail" data-hotspot-detail>`;
	if (first) {
		out += `<p class="hd-label">${first.n}. ${escHtml(first.label)}</p><p class="hd-text">${escHtml(first.text)}</p><a class="fact-chip" href="#fact-${escAttr(first.factRef)}">查看事实 ${escHtml(first.factRef)}</a>`;
	}
	out += `</div>`;
	out += `<div class="t5-noscript-list"><p class="muted">热点文字对照：</p><ul>` + pts.map((p) => `<li><strong>${p.n}. ${escHtml(p.label)}</strong>：${escHtml(p.text)}（事实 ${escHtml(p.factRef)}）</li>`).join("") + `</ul></div>`;
	out += `</div>`;
	return out;
}

export function renderScreenBody(sc: ScreenItem, imageMap: Record<string, ImageInfo>): string {
	const b = sc.body || {};
	switch (sc.template) {
		case "Q1": return renderQ1(b);
		case "T1": return renderT1(b);
		case "T2": return renderT2(b);
		case "T3": return renderT3(b);
		case "T4": return renderT4(b);
		case "T5": return renderT5(b, imageMap);
		default: return "";
	}
}

export function renderScreenCard(
	sc: ScreenItem,
	idx: number,
	total: number,
	imageMap: Record<string, ImageInfo>,
	validDocAnchors: Set<string>,
): string {
	const tplLabel = TEMPLATE_LABEL_ZH[sc.template] || sc.template;
	const actLabel = ACT_LABEL_ZH[sc.act] || sc.act;
	const hasDoc = validDocAnchors.has(sc.docAnchor);
	const refs = (sc.factRefs || []).map((f) => `<a class="fact-chip" href="#fact-${escAttr(f)}">${escHtml(f)}</a>`).join("");
	return `<article class="screen-card" id="${escAttr(sc.id)}" data-screen-card="${idx}" data-template="${escAttr(sc.template)}" aria-labelledby="title-${escAttr(sc.id)}"${idx === 0 ? "" : " hidden"}>` +
		`<div class="screen-meta-row"><span class="pill pill-dark">屏 ${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span><span class="pill">${escHtml(actLabel)}</span><span class="pill">${escHtml(sc.template)} · ${escHtml(tplLabel)}</span>` +
		(hasDoc ? `<button type="button" class="btn btn-sm btn-ghost js-only goto-doc-btn" data-doc-anchor="${escAttr(sc.docAnchor)}">对照文档小节 →</button>` : "") +
		`</div><h4 class="screen-title" id="title-${escAttr(sc.id)}">${escHtml(sc.title)}</h4>` +
		`<p class="screen-summary">${escHtml(sc.summary)}</p>` +
		(sc.bullets && sc.bullets.length ? `<ul class="screen-bullets">${sc.bullets.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>` : "") +
		`<div class="screen-stage">${renderScreenBody(sc, imageMap)}</div>` +
		(refs ? `<div class="fact-chips"><span class="muted">本屏依据事实：</span>${refs}</div>` : "") +
		`<div class="screen-pager"><button type="button" class="btn prev-screen-btn" data-prev="${idx - 1}"${idx === 0 ? " disabled" : ""}>← 上一屏</button><button type="button" class="btn btn-primary next-screen-btn" data-next="${idx + 1}"${idx === total - 1 ? " disabled" : ""}>${idx === total - 1 ? "已到最后一屏" : "下一屏 →"}</button></div></article>`;
}
