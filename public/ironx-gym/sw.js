/* Gym Booking Demo — offline-first service worker.
 * `scripts/build-precache.mjs` rewrites PRECACHE_URLS after `next build`
 * with the complete file list of ./out — so the whole app works offline
 * the moment the SW installs.
 */
const VERSION = "v-mv9lpzm3";
const CACHE = `gym-demo-${VERSION}`;

// Filled in by build-precache.mjs; core fallback list for fresh checkouts.
let PRECACHE_URLS = [
  "/ironx-gym/",
  "/ironx-gym/404.html",
  "/ironx-gym/__next.__PAGE__.txt",
  "/ironx-gym/__next._full.txt",
  "/ironx-gym/__next._head.txt",
  "/ironx-gym/__next._index.txt",
  "/ironx-gym/__next._tree.txt",
  "/ironx-gym/_next/static/OSjlQYUloCiCcZKq1voLJ/_buildManifest.js",
  "/ironx-gym/_next/static/OSjlQYUloCiCcZKq1voLJ/_clientMiddlewareManifest.json",
  "/ironx-gym/_next/static/OSjlQYUloCiCcZKq1voLJ/_ssgManifest.js",
  "/ironx-gym/_next/static/chunks/2f236954d6a65e12.js",
  "/ironx-gym/_next/static/chunks/3f9153dfbac86d20.css",
  "/ironx-gym/_next/static/chunks/58c60a5fa6b544da.js",
  "/ironx-gym/_next/static/chunks/5b50537c716ed392.js",
  "/ironx-gym/_next/static/chunks/76cd1ec21202d070.js",
  "/ironx-gym/_next/static/chunks/771dedee3f5e1621.js",
  "/ironx-gym/_next/static/chunks/9f157f953cd48d7a.js",
  "/ironx-gym/_next/static/chunks/a6dad97d9634a72d.js",
  "/ironx-gym/_next/static/chunks/a6dad97d9634a72d.js.map",
  "/ironx-gym/_next/static/chunks/e461e3027eb348df.js",
  "/ironx-gym/_next/static/chunks/turbopack-b702dda9a075337d.js",
  "/ironx-gym/_not-found/__next._full.txt",
  "/ironx-gym/_not-found/__next._head.txt",
  "/ironx-gym/_not-found/__next._index.txt",
  "/ironx-gym/_not-found/__next._not-found.__PAGE__.txt",
  "/ironx-gym/_not-found/__next._not-found.txt",
  "/ironx-gym/_not-found/__next._tree.txt",
  "/ironx-gym/_not-found.html",
  "/ironx-gym/_not-found.txt",
  "/ironx-gym/fonts/cairo-arabic.woff2",
  "/ironx-gym/fonts/cairo-latin.woff2",
  "/ironx-gym/icons/icon-180.png",
  "/ironx-gym/icons/icon-192.png",
  "/ironx-gym/icons/icon-512.png",
  "/ironx-gym/icons/icon.svg",
  "/ironx-gym/index.txt",
  "/ironx-gym/manifest.webmanifest",
  "/ironx-gym/robots.txt"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/ironx-gym/sw.js") return;

  event.respondWith(
    caches.match(req, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === "navigate") {
            return caches.match("/ironx-gym/", { ignoreVary: true });
          }
          return Response.error();
        });
    })
  );
});
