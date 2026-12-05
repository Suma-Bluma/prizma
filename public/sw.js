const CACHE = "prizma-v29";
const FILES = ["./", "./index.html", "./ilustrace.js", "./manifest.webmanifest", "./ikona-192.png", "./ikona-512.png",
  "./navod-prihlaseni.jpg", "./navod-vytvoreni.jpg", "./navod-overeni.jpg", "./studium.css", "./ulohy.js", "./ai-prohlizec.js", "./ai-vlakno.js",
  "./osnovy.js", "./cekani.css", "./cekani.js", "./matiklub.svg", "./zapis.css", "./zapis.js"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("prizma-") && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const file = FILES.find(candidate => new URL(candidate, self.registration.scope).href === url.href);
  if (request.mode !== "navigate" && !file) return;
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(request) || (request.mode === "navigate" && await cache.match("./")) || Response.error();
  }));
});
