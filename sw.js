// Auto-generated offline PWA service worker for Smash It! Travel.
const CACHE_NAME = "smashit-travel-1797346541659";
const PRECACHE_URLS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/index-DYk2_BlH.js",
  "./assets/index-DjXAHWSC.css",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./travel-data/curriculum.json",
  "./travel-data/flashcard-path.json",
  "./travel-data/reading-decks.json",
  "./travel-data/seed-progress.json",
  "./travel-data/silly-sentences.json",
  "./travel-data/stories.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) {
        // Refresh in background when online; return cached immediately for zero latency.
        event.waitUntil(
          fetch(req)
            .then((response) => {
              if (response && response.ok) {
                return caches.open(CACHE_NAME).then((cache) => cache.put(req, response.clone()));
              }
            })
            .catch(() => undefined)
        );
        return cached;
      }
      return fetch(req)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)));
          }
          return response;
        })
        .catch(() => {
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("", { status: 503, statusText: "Offline" });
        });
    })
  );
});
