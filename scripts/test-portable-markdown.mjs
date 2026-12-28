/** normalizePortableMarkdown 单元测试（node scripts/test-portable-markdown.mjs） */
import assert from "node:assert/strict";
import test from "node:test";
import { normalizePortableMarkdown } from "../src/utils/portable-markdown.ts";

const p = (text, extra = {}) => ({
	_type: "block",
	_key: extra._key || "k1",
	style: "normal",
	children: [{ _type: "span", _key: "s0", text, marks: [] }],
});

test("Markdown 链接转为 PortableText link markDef 与 span mark 引用", () => {
	const out = normalizePortableMarkdown([p("对照 [官方 Release](https://github.com/deepseek-ai/deepseek-harness/releases) 与 [版本页](/releases/)。")]);
	const block = out[0];
	assert.ok(Array.isArray(block.markDefs) && block.markDefs.length === 2, "应生成 2 条 markDefs");
	const hrefs = block.markDefs.map((m) => m.href);
	assert.deepEqual(hrefs, ["https://github.com/deepseek-ai/deepseek-harness/releases", "/releases/"]);
	for (const md of block.markDefs) {
		const span = block.children.find((c) => c.text.includes(md._type) || c.marks.includes(md._key));
		assert.ok(span, `应有引用 ${md._key} 的 span`);
	}
});

test("链接与粗体/行内代码混排不串扰", () => {
	const out = normalizePortableMarkdown([p("**注意** 看 [文档](https://example.com/a) 里的 `ctx.on()` 参数")]);
	const block = out[0];
	const texts = block.children.map((c) => c.text).join("");
	assert.equal(texts, "注意 看 文档 里的 ctx.on() 参数");
	assert.ok(block.children.some((c) => c.marks.includes("strong")));
	assert.ok(block.children.some((c) => c.marks.includes("code")));
	assert.equal(block.markDefs.length, 1);
});

test("危险协议链接不转换为超链接", () => {
	const out = normalizePortableMarkdown([p("点击 [坏链接](javascript:alert(1)) 试试")]);
	assert.equal(out[0].markDefs, undefined);
});

test("已有 link markDef 的富文本保留且不重复解析", () => {
	const src = [{
		_type: "block",
		_key: "b1",
		style: "normal",
		markDefs: [{ _type: "link", _key: "m1", href: "https://example.com" }],
		children: [{ _type: "span", _key: "s1", text: "官方链接", marks: ["m1"] }],
	}];
	const out = normalizePortableMarkdown(src);
	assert.equal(out[0].markDefs.length, 1);
	assert.deepEqual(out[0].children[0].marks, ["m1"]);
});

test("围栏代码块合并为 code 块且内部链接语法不渲染成 link", () => {
	const out = normalizePortableMarkdown([
		p("```bash"),
		p("curl https://example.com # [不是链接](https://x.com)"),
		p("```"),
	]);
	assert.equal(out.length, 1);
	assert.equal(out[0]._type, "code");
	assert.match(out[0].code, /curl https:\/\/example\.com/);
	assert.equal(out[0].markDefs, undefined);
});
