/** POST /api/chat —— 小深蓝对话接口（SSE 流式）。 */
import type { APIRoute } from "astro";
import { handleXslChat } from "../../lib/xsl/chat";

export const prerender = false;

function clientIp(request: Request, fallback: string): string {
	const xff = request.headers.get("x-forwarded-for");
	if (xff) return xff.split(",")[0].trim();
	const real = request.headers.get("x-real-ip");
	if (real) return real.trim();
	return fallback || "unknown";
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
	let input: any;
	try {
		const text = await request.text();
		if (text.length > 8192) return new Response(JSON.stringify({ error: "payload too large" }), { status: 413, headers: { "Content-Type": "application/json" } });
		input = JSON.parse(text || "{}");
	} catch {
		return new Response(JSON.stringify({ error: "invalid json" }), { status: 400, headers: { "Content-Type": "application/json" } });
	}
	let ip = "unknown";
	try {
		ip = clientIp(request, clientAddress || "");
	} catch {
		ip = clientIp(request, "");
	}
	try {
		const res = await handleXslChat(input, ip, request.signal);
		return new Response(res.body, { status: res.status, headers: res.headers || {} });
	} catch (e: any) {
		console.error("[xsl-chat] error:", e);
		return new Response(JSON.stringify({ error: "chat failed" }), { status: 500, headers: { "Content-Type": "application/json" } });
	}
};

export const ALL: APIRoute = () =>
	new Response(JSON.stringify({ error: "method not allowed" }), {
		status: 405,
		headers: { "Content-Type": "application/json", Allow: "POST" },
	});
