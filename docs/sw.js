// Al publicar cambios, sube el número de CACHE para que los teléfonos reciban la versión nueva.
const PREFIX = "libreta-fuerza-";
const CACHE = PREFIX + "3";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "vendor/three.min.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  ...[400, 500, 600, 700].map(w => `fonts/barlow-latin-${w}-normal.woff2`),
  "fonts/big-shoulders-display-latin-800-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request, {ignoreSearch: true}))
    .then(r => r || fetch(e.request)));
});
