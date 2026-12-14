import { CURRENCIES } from "@/data/currencies";
import { BASE_PATH, withBase } from "@/lib/base-path";

// Rendered once at build time into out/sw.js.
export const dynamic = "force-static";

const CACHE_PREFIX = "cash-ledger-";
const VERSION = `${CACHE_PREFIX}${Date.now()}`;
const PAGES = ["/", "/total/", "/denominations/", ...CURRENCIES.map((c) => `/denominations/${c.code}/`)].map(withBase);
const ASSETS = ["/manifest.webmanifest", "/sidebar-icon.png", "/icon-192.png", "/icon-512.png"].map(withBase);

/**
 * Offline support: on install, cache every page plus the static assets they reference;
 * afterwards serve pages network-first (falling back to cache) and static files cache-first.
 * Other sites on the same origin (e.g. sibling GitHub project pages) are left alone.
 */
const source = `
const CACHE = ${JSON.stringify(VERSION)};
const CACHE_PREFIX = ${JSON.stringify(CACHE_PREFIX)};
const BASE = ${JSON.stringify(BASE_PATH)};
const STATIC = BASE + "/_next/static/";
const PAGES = ${JSON.stringify(PAGES)};
const ASSETS = ${JSON.stringify(ASSETS)};

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const found = new Set(ASSETS);
    for (const page of PAGES) {
      try {
        const res = await fetch(page, { cache: "no-cache" });
        if (!res.ok) continue;
        const html = await res.clone().text();
        for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) if (m[1].startsWith(STATIC)) found.add(m[1]);
        await cache.put(page, res);
      } catch {}
    }
    await Promise.all([...found].map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(CACHE_PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || !url.pathname.startsWith(BASE + "/")) return;

  if (url.pathname.startsWith(STATIC) || ASSETS.includes(url.pathname)) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    })));
    return;
  }

  event.respondWith(fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
    }
    return res;
  }).catch(async () => {
    const page = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
    return (await caches.match(req)) ||
      (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === "navigate" ? await caches.match(page) : undefined) ||
      Response.error();
  }));
});
`;

export function GET() {
  return new Response(source, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" },
  });
}
