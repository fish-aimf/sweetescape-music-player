const CACHE_PREFIX = "phone-app-";

const CACHE = `${CACHE_PREFIX}1`;

const PAGE = "/phone/index.html";

const ASSETS = [ PAGE, "/phone/app.js", "/phone/store.js", "/phone/online.js", "/phone/player.js", "/phone/style.css", "/phone/manifest.webmanifest", "/phone/icon.svg", "/phone/icon-180.png", "/phone/icon-512.png" ];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {
    cache: "no-cache"
  })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith("/phone/")) return;
  const wanted = event.request.mode === "navigate" ? PAGE : url.pathname;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(wanted)).then(cached => cached || fetch(event.request)));
});
