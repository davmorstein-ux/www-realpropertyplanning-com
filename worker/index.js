import { handleFormMail } from "./formMail";

/**
 * Tiny Worker in front of the static site (Nov 1, 2026). It runs only for
 * /.well-known/* and /assets/* (see run_worker_first in wrangler.jsonc); every
 * other address is served straight from the static files, with no Worker involved.
 *
 * /.well-known/*: the site's fallback answers an unknown address with an HTML
 * page. AI agents and registries probe standard files such as
 * /.well-known/ard.json; getting HTML back made PageSpeed report "ARD manifest
 * is invalid". A real file in public/.well-known/ is still served as-is; an
 * address there with no file gets an honest plain-text 404.
 *
 * /assets/* (Dec 14, 2026): public/_headers gives everything under /assets a
 * one-year "immutable" cache, and Cloudflare applied it to 404s as well. A
 * browser that asked for a code file in the seconds while a deploy was going
 * live kept that 404 for a year, so the site stayed blank for that visitor
 * even after a reload (src/lib/chunkRecovery.ts reloads, but got the kept 404
 * again). Found when the live site went blank in a browser after a deploy.
 * Successful asset responses pass through unchanged and keep their long cache;
 * only failures are marked no-store, so the next reload asks again.
 */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    /* Form mail (Jan 2, 2027). */
    if (url.pathname === "/api/send-message") return handleFormMail(request, env, ctx);
    if (url.pathname.startsWith("/api/")) return new Response("Not found\n", { status: 404, headers: { "cache-control": "no-store" } });

    const res = await env.ASSETS.fetch(request);

    if (url.pathname.startsWith("/assets/")) {
      if (res.ok || res.status === 304) return res;
      const headers = new Headers(res.headers);
      headers.set("cache-control", "no-store");
      return new Response(res.body, { status: res.status, headers });
    }

    const type = res.headers.get("content-type") || "";
    if (res.status === 404 || (res.status === 200 && type.includes("text/html"))) {
      return new Response("Not found\n", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" },
      });
    }
    return res;
  },
};
