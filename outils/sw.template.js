// Service worker de Cap civique : met l'application en cache pour l'utiliser hors ligne.
// Fichier généré par outils/gen_sw.py : ne pas modifier sw.js à la main.
const VERSION = "__VERSION__";
const CORE = __CORE__;
const IMAGES = __IMAGES__;

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    // La nouvelle version remplace l'ancienne sans rien demander : elle sert dès la prochaine ouverture.
    self.skipWaiting();
    // Les images sont mises en cache en arrière-plan : un échec n'empêche pas l'installation.
    await Promise.allSettled(IMAGES.map(u => c.add(u)));
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === "navigate") return (await c.match("index.html")) || Response.error();
      return Response.error();
    }
  })());
});
