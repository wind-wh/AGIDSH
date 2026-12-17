/** POST /api/search —— 小深蓝（旧站 xsl-assistant.js）的检索接口。 */
import type { APIRoute } from "astro";
import { handleXslSearch } from "../../lib/xsl/engine";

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
		const res = await handleXslSearch(input && input.q, ip);
		const headers: Record<string, string> = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
		if (res.headers) for (const [k, v] of Object.entries(res.headers)) headers[k] = v;
		return new Response(JSON.stringify(res.body), { status: res.status, headers });
	} catch (e: any) {
		console.error("[xsl-search] error:", e);
		return new Response(JSON.stringify({ error: "search failed" }), { status: 500, headers: { "Content-Type": "application/json" } });
	}
};

export const ALL: APIRoute = () =>
	new Response(JSON.stringify({ error: "method not allowed" }), {
		status: 405,
		headers: { "Content-Type": "application/json", Allow: "POST" },
	});
