/** 列表页无限滚动：滚到底自动取下一页并追加，不显示「下一页」文字链接。 */
const LIST = ".ds-cards, .ds-caps";
/** 选择器必须逐个带 `>`：`.ds-cards, .ds-caps > li` 会被拆成两个选择器。 */
const ITEMS = ".ds-cards > li, .ds-caps > li";
const MARKER = ".ds-infinite[data-next]";
const PRELOAD = 400;

export function initInfinite(): void {
	const marker = document.querySelector<HTMLElement>(MARKER);
	const list = document.querySelector<HTMLElement>(LIST);
	if (!marker || !list) return;

	let next: string | null = marker.dataset.next ?? null;
	let loading = false;
	let io: IntersectionObserver;

	const load = async (): Promise<void> => {
		if (!next || loading) return;
		loading = true;
		marker.classList.add("is-loading");
		try {
			const res = await fetch(next, { credentials: "same-origin" });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const html = await res.text();
			const doc = new DOMParser().parseFromString(html, "text/html");
			const items = doc.querySelectorAll<HTMLElement>(ITEMS);
			for (const li of Array.from(items)) list.appendChild(document.importNode(li, true));
			const fresh = doc.querySelector<HTMLElement>(MARKER);
			next = fresh?.dataset.next ?? null;
			if (next) marker.dataset.next = next;
			else marker.remove();
		} catch {
			/* 网络抖动：保持图标，下次滚动自动重试 */
		} finally {
			loading = false;
			marker.classList.remove("is-loading");
			// 首屏补满：列表底边还没到视口底部就继续取，填满即停（不做无限预载）
			const filled = list.getBoundingClientRect().bottom >= window.innerHeight - 60;
			if (next && !filled) {
				void load();
			} else {
				// IO 只在「进入 / 离开」时回调，位置变化不触发，需要重新观察
				io.unobserve(marker);
				io.observe(marker);
			}
		}
	};

	io = new IntersectionObserver(
		(entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			void load();
		},
		{ rootMargin: `${PRELOAD}px 0px` },
	);
	io.observe(marker);
}
