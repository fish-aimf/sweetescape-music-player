const CACHE_PREFIX = "phone-test-";

const CACHE = `${CACHE_PREFIX}2`;

const ASSETS = [ "/phone-test/index.html", "/phone-test/app.js", "/phone-test/style.css", "/phone-test/manifest.webmanifest", "/icons/icon-192.png", "/favicon.svg" ];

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
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request, {
    ignoreSearch: true
  })).then(cached => cached || fetch(event.request)));
});
