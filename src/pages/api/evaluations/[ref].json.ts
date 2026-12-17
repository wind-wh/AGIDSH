import type { APIRoute } from "astro";
import { getPublishedByRef, pluginExists } from "../../../lib/eval/repo";

export const prerender = false;

const headers = (cache: string) => ({
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": cache,
});
const json = (data: unknown, status = 200, cache = "public, max-age=300") =>
  new Response(JSON.stringify(data), { status, headers: headers(cache) });

export const GET: APIRoute = async ({ params }) => {
  const raw = params.ref ?? "";
  let ref = raw;
  try {
    ref = decodeURIComponent(raw);
  } catch {
    return json({ error: "bad_ref" }, 400, "no-store");
  }
  // 只接受 slug 形态（字母数字开头，允许 - _ .，长度受控）；拒绝路径穿越与奇怪输入
  if (!ref || ref.length > 160 || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(ref)) {
    return json({ error: "bad_ref" }, 400, "no-store");
  }
  const report = getPublishedByRef(ref);
  if (!report) {
    // 未评测：200 + latest:null；但只有插件确实存在才给 200，否则 404
    if (pluginExists(ref)) {
      return json({ pluginRef: ref, latest: null, count: 0 }, 200, "public, max-age=60");
    }
    return json({ error: "not_found" }, 404, "no-store");
  }
  return json({ pluginRef: ref, latest: report, count: report.versions?.length ?? 1 });
};

export const ALL: APIRoute = () =>
  new Response(JSON.stringify({ error: "method_not_allowed" }), {
    status: 405,
    headers: { ...headers("no-store"), Allow: "GET, HEAD" },
  });
