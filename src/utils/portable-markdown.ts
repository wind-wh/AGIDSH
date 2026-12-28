/**
 * PortableText 正文的 Markdown 兼容规范化（渲染期执行，不改数据库）。
 *
 * 背景：AI 导读导入时，Markdown 源码被按行存成了普通 block：
 *   ```bash / npx ... / ```   ← 围栏代码块散成了普通文本行
 *   **粗体**、`行内代码`       ← 未解析的行内 Markdown 标记
 *
 * 渲染前做两件事：
 *   1. 围栏代码块 → emdash 原生 `_type: "code"` 块（带 language，由内置 Code 组件渲染）
 *   2. `**x**` → strong mark，`` `x` `` → code mark
 *   3. `[文字](url)` → PortableText `link` mark（写入 block.markDefs，仅 http(s) / 站内路径 / 锚点链接）
 *
 * 已经是规范 PortableText 的内容原样透传（已存在的 link markDef 保留）；未闭合的围栏/标记保持原文。
 */

type AnyBlock = Record<string, any>;

const OPEN_FENCE = /^`{3,}([^\n`]*)$/;
const CLOSE_FENCE = /^`{3,}$/;
const LINK_RE = /^\[([^\]\n]{1,200})\]\(([^)\s]{1,500})\)/;

function isSafeLinkHref(href: string): boolean {
	if (/^https?:\/\//i.test(href)) return true;
	return href.startsWith("/") || href.startsWith("#");
}

function blockText(block: AnyBlock | undefined): string {
	if (!block || !Array.isArray(block.children)) return "";
	return block.children.map((c: any) => (typeof c?.text === "string" ? c.text : "")).join("");
}

function isPlainBlock(block: AnyBlock | undefined): boolean {
	return !!block && block._type === "block" && Array.isArray(block.children);
}

/** 行内 Markdown → spans（`**x**`、`` `x` ``、`[文字](url)`）；未闭合的标记保持原文。 */
function splitInline(text: string, baseMarks: string[], keyBase: string, seq: { n: number }, markDefs: AnyBlock[], markKeyByHref: Map<string, string>): AnyBlock[] {
	const out: AnyBlock[] = [];
	let buf = "";

	const flush = () => {
		if (!buf) return;
		out.push({ _type: "span", _key: `${keyBase}-s${seq.n++}`, text: buf, marks: baseMarks });
		buf = "";
	};
	const pushMarked = (t: string, marks: string[]) => {
		if (!t) return;
		out.push({ _type: "span", _key: `${keyBase}-s${seq.n++}`, text: t, marks });
	};

	let i = 0;
	while (i < text.length) {
		if (text[i] === "[") {
			const m = LINK_RE.exec(text.slice(i));
			if (m && isSafeLinkHref(m[2])) {
				flush();
				let mk = markKeyByHref.get(m[2]);
				if (!mk) {
					mk = `${keyBase}-m${markDefs.length}`;
					markDefs.push({ _type: "link", _key: mk, href: m[2] });
					markKeyByHref.set(m[2], mk);
				}
				pushMarked(m[1], [...baseMarks, mk]);
				i += m[0].length;
				continue;
			}
		}
		if (text.startsWith("**", i)) {
			const end = text.indexOf("**", i + 2);
			if (end > i + 2) {
				flush();
				pushMarked(text.slice(i + 2, end), [...baseMarks, "strong"]);
				i = end + 2;
				continue;
			}
		}
		if (text[i] === "`") {
			const end = text.indexOf("`", i + 1);
			if (end > i + 1) {
				flush();
				pushMarked(text.slice(i + 1, end), [...baseMarks, "code"]);
				i = end + 1;
				continue;
			}
		}
		buf += text[i];
		++i;
	}
	flush();
	return out;
}

export function normalizePortableMarkdown(value: unknown): any[] {
	if (!Array.isArray(value)) return [];
	const out: any[] = [];
	let i = 0;

	while (i < value.length) {
		const block = value[i] as AnyBlock;
		const trimmed = blockText(block).trim();
		const open = OPEN_FENCE.exec(trimmed);

		// 1) 围栏代码块：从 ```lang 开始，到下一个 ``` 结束
		if (open && isPlainBlock(block)) {
			let j = i + 1;
			const lines: string[] = [];
			let closed = false;
			while (j < value.length && isPlainBlock(value[j] as AnyBlock)) {
				const t = blockText(value[j] as AnyBlock).trim();
				if (CLOSE_FENCE.test(t)) {
					closed = true;
					break;
				}
				lines.push(blockText(value[j] as AnyBlock).replace(/\s+$/, ""));
				++j;
			}
			if (closed) {
				const lang = (open[1] || "").trim().split(/\s+/)[0] || "";
				out.push({
					_type: "code",
					_key: typeof block._key === "string" ? `md-${block._key}` : `md-code-${i}`,
					code: lines.join("\n"),
					...(lang ? { language: lang } : {}),
				});
				i = j + 1;
				continue;
			}
		}

		// 2) 普通 block：解析行内 Markdown
		if (isPlainBlock(block)) {
			const seq = { n: 0 };
			const keyBase = typeof block._key === "string" ? block._key : `b${i}`;
			const markDefs: AnyBlock[] = Array.isArray(block.markDefs) ? [...block.markDefs] : [];
			const markKeyByHref = new Map<string, string>();
			for (const md of markDefs) if (md?._type === "link" && typeof md.href === "string") markKeyByHref.set(md.href, md._key);
			const children: AnyBlock[] = [];
			for (const child of block.children) {
				if (child && typeof child.text === "string") {
					const marks = Array.isArray(child.marks) ? child.marks : [];
					if (marks.length > 0 && !child.text.includes("](") && !child.text.includes("**") && !child.text.includes("`")) {
						children.push({ ...child, marks });
					} else {
						children.push(...splitInline(child.text, marks, keyBase, seq, markDefs, markKeyByHref));
					}
				} else if (child) {
					children.push(child);
				}
			}
			out.push({ ...block, children, ...(markDefs.length ? { markDefs } : {}) });
		} else {
			out.push(block);
		}
		++i;
	}
	return out;
}
