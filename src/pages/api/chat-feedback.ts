/** POST /api/chat-feedback —— 回答点赞 / 点踩（同一 client 对同一消息只保留最后一次）。 */
import type { APIRoute } from "astro";
import { saveFeedback } from "../../lib/xsl/store";

export const prerender = false;

function json(body: any, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
	});
}

export const POST: APIRoute = async ({ request }) => {
	let input: any;
	try {
		const text = await request.text();
		if (text.length > 2048) return json({ error: "payload too large" }, 413);
		input = JSON.parse(text || "{}");
	} catch {
		return json({ error: "invalid json" }, 400);
	}
	const client = String(input.client || "").trim();
	const session = String(input.session || "").trim();
	const messageId = Number(input.message_id);
	const rating = Number(input.rating);
	if (!/^[a-zA-Z0-9_-]{6,48}$/.test(client)) return json({ error: "invalid client" }, 400);
	if (!/^[a-zA-Z0-9_-]{6,48}$/.test(session)) return json({ error: "invalid session" }, 400);
	if (!Number.isInteger(messageId) || messageId <= 0) return json({ error: "invalid message_id" }, 400);
	if (rating !== 1 && rating !== -1) return json({ error: "invalid rating" }, 400);
	try {
		const ok = saveFeedback({ message_id: messageId, session_id: session, client, rating });
		return ok ? json({ ok: true }) : json({ error: "message not found" }, 404);
	} catch (e: any) {
		console.error("[xsl-feedback] error:", e && e.message ? e.message : e);
		return json({ error: "feedback failed" }, 500);
	}
};

export const ALL: APIRoute = () => json({ error: "method not allowed" }, 405);
