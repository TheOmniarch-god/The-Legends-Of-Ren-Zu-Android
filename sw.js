// Service worker for The Legends of Ren Zu.
// Goals, in order:
//   1. be installable (a fetch handler + manifest),
//   2. make a cold mobile start fast by serving the app shell from cache while the
//      network revalidates in the background (stale-while-revalidate),
//   3. never trap an old deployment: bump VERSION on every release so the new
//      shell replaces the cached one.
//
// Bump this whenever index.html / app.bundle.js / vendor React change.
const VERSION = "renzu-v3";
const SHELL_CACHE = `${VERSION}-shell`;
const RUNTIME_CACHE = `${VERSION}-runtime`;
// Only the small shell files are precached. Nothing here is big enough to make the
// install step slow on a phone.
const SHELL = [
  "/",
  "/app.bundle.js",
  "/vendor/react.production.min.js",
  "/vendor/react-dom.production.min.js",
  "/assets/intro/intro-art-320.webp",
  "/assets/intro/emblem-120.webp",
  "/icons/icon-192.png",
  "/manifest.webmanifest",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      // add() each entry so one 404 cannot fail the whole install.
      Promise.all(SHELL.map((url) => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !key.startsWith(VERSION))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

function isShellRequest(url, request) {
  if (url.origin !== self.location.origin) return false;
  if (request.mode === "navigate") return true;
  return (
    url.pathname === "/app.bundle.js" ||
    url.pathname.startsWith("/vendor/") ||
    url.pathname.startsWith("/assets/intro/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest"
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // API + auth always go to the network: account data must never be stale.
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/lib/api/")) return;

  if (!isShellRequest(url, request)) return;

  // Navigations: cached shell immediately, fresh copy stored for the next launch.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        const cached = (await cache.match("/")) || (await cache.match("/index.html"));
        const network = fetch(request)
          .then((response) => {
            if (response && response.ok) cache.put("/", response.clone());
            return response;
          })
          .catch(() => null);
        return cached || (await network) || Response.error();
      })()
    );
    return;
  }

  // Static shell assets: stale-while-revalidate.
  event.respondWith(
    (async () => {
      const cache = await caches.open(RUNTIME_CACHE);
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        })
        .catch(() => null);
      return cached || (await network) || Response.error();
    })()
  );
});
