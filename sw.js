const APP_CACHE = "bois-fernandez-app-v1";
const TILE_CACHE = "bois-fernandez-tiles-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./parcelles.geojson",
  "./manifest.json",
  "./icon.svg",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_CACHE).then(cache =>
      Promise.allSettled(
        APP_SHELL.map(url =>
          fetch(url).then(res => {
            if (res && (res.ok || res.type === "opaque")) {
              return cache.put(url, res);
            }
          })
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(k => k !== APP_CACHE && k !== TILE_CACHE)
            .map(k => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // 1. Tuiles IGN : cache prioritaire + sauvegarde automatique des zones consultées
  if (url.hostname === "data.geopf.fr") {
    event.respondWith(
      caches.open(TILE_CACHE).then(async cache => {
        const cached = await cache.match(req.url);
        if (cached) return cached;
        try {
          const networkRes = await fetch(req);
          if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
            cache.put(req.url, networkRes.clone());
          }
          return networkRes;
        } catch (_) {
          return new Response("", { status: 504 });
        }
      })
    );
    return;
  }

  // 2. Librairie Leaflet (CDN) : cache prioritaire
  if (url.hostname === "unpkg.com") {
    event.respondWith(
      caches.open(APP_CACHE).then(async cache => {
        const cached = await cache.match(req.url);
        if (cached) return cached;
        const networkRes = await fetch(req);
        if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
          cache.put(req.url, networkRes.clone());
        }
        return networkRes;
      })
    );
    return;
  }

  // 3. Application GitHub Pages : réseau prioritaire (mises à jour immédiates), secours cache hors-ligne
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then(networkRes => {
          if (networkRes && networkRes.ok) {
            const copy = networkRes.clone();
            caches.open(APP_CACHE).then(cache => cache.put(req, copy));
          }
          return networkRes;
        })
        .catch(async () => {
          const cache = await caches.open(APP_CACHE);
          const cached = await cache.match(req);
          if (cached) return cached;
          if (req.mode === "navigate") return cache.match("./index.html");
          return new Response("", { status: 503 });
        })
    );
  }
});