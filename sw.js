/* Offline cache so the app works with no connection once it has loaded one time. */
const CACHE = "pairing-party-v34";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest", "./icons/icon.svg", "./icons/icon-32.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png",
  "./css/style.css",
  "./js/seed.js", "./js/store.js", "./js/data.js", "./js/engine.js", "./js/cards.js", "./js/app.js",
  "./vendor/xlsx.full.min.js",
  "./assets/divider-scroll.png", "./assets/divider-leaf.png", "./assets/divider-thin.png",
  "./fonts/BodoniModa.ttf", "./fonts/BodoniModa-Italic.ttf",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

/* network-first so updates show up when online; fall back to cache offline */
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});































