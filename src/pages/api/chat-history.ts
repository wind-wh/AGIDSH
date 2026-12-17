/** GET /api/chat-history?client=...&id=... —— 服务端会话列表 / 单个会话消息；DELETE 删除会话。 */
import type { APIRoute } from "astro";
import { deleteSession, getSessionMessages, listSessions } from "../../lib/xsl/store";

export const prerender = false;

const CLIENT_RE = /^[a-zA-Z0-9_-]{6,48}$/;
const SESSION_RE = /^[a-zA-Z0-9_-]{6,48}$/;

function json(body: any, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
	});
}

export const GET: APIRoute = ({ url }) => {
	const client = String(url.searchParams.get("client") || "").trim();
	const id = String(url.searchParams.get("id") || "").trim();
	if (!CLIENT_RE.test(client)) return json({ error: "invalid client" }, 400);
	try {
		if (id) {
			if (!SESSION_RE.test(id)) return json({ error: "invalid session" }, 400);
			const data = getSessionMessages(client, id);
			if (!data.session) return json({ error: "not found" }, 404);
			return json(data);
		}
		const limit = parseInt(url.searchParams.get("limit") || "12", 10) || 12;
		return json({ sessions: listSessions(client, limit) });
	} catch (e: any) {
		console.error("[xsl-history] error:", e && e.message ? e.message : e);
		return json({ error: "history failed" }, 500);
	}
};

export const DELETE: APIRoute = async ({ request, url }) => {
	let input: any = {};
	try {
		const text = await request.text();
		input = text ? JSON.parse(text) : {};
	} catch {}
	const client = String(input.client || url.searchParams.get("client") || "").trim();
	const id = String(input.id || url.searchParams.get("id") || "").trim();
	if (!CLIENT_RE.test(client) || !SESSION_RE.test(id)) return json({ error: "invalid params" }, 400);
	try {
		const ok = deleteSession(client, id);
		return json({ ok });
	} catch (e: any) {
		console.error("[xsl-history] delete error:", e && e.message ? e.message : e);
		return json({ error: "delete failed" }, 500);
	}
};

export const ALL: APIRoute = () => json({ error: "method not allowed" }, 405);
