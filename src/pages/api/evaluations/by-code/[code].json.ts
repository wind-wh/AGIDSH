import type { APIRoute } from "astro";
import { getPublishedByCode } from "../../../../lib/eval/repo";

export const prerender = false;

const json = (data: unknown, status = 200, cache = "public, max-age=300") =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache },
  });

export const GET: APIRoute = async ({ params }) => {
  const code = (params.code ?? "").trim();
  if (!code || code.length > 80 || !/^[A-Za-z0-9._-]+$/.test(code)) {
    return json({ error: "bad_code" }, 400, "no-store");
  }
  const report = getPublishedByCode(code);
  if (!report) return json({ error: "not_found" }, 404, "no-store");
  return json({ latest: report });
};

export const ALL: APIRoute = () =>
  new Response(JSON.stringify({ error: "method_not_allowed" }), {
    status: 405,
    headers: { "Content-Type": "application/json; charset=utf-8", Allow: "GET, HEAD", "Cache-Control": "no-store" },
  });
