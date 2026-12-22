// Service worker de Cap civique : met l'application en cache pour l'utiliser hors ligne.
// Fichier généré par outils/gen_sw.py : ne pas modifier sw.js à la main.
const VERSION = "capcivique-f5632eb4f4";
const CORE = ["./", "index.html", "data.json", "quiz.json", "manifest.webmanifest", "favicon.svg", "apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
const IMAGES = ["img/0.webp", "img/1.webp", "img/10.webp", "img/100.webp", "img/101.webp", "img/102.webp", "img/103.webp", "img/104.webp", "img/105.webp", "img/106.webp", "img/107.webp", "img/108.webp", "img/109.webp", "img/11.webp", "img/110.webp", "img/111.webp", "img/112.webp", "img/113.webp", "img/114.webp", "img/115.webp", "img/116.webp", "img/117.webp", "img/118.webp", "img/119.webp", "img/12.webp", "img/120.webp", "img/121.webp", "img/122.webp", "img/123.webp", "img/124.webp", "img/125.webp", "img/126.webp", "img/127.webp", "img/128.webp", "img/129.webp", "img/13.webp", "img/130.webp", "img/131.webp", "img/132.webp", "img/133.webp", "img/134.webp", "img/135.svg", "img/136.webp", "img/137.webp", "img/138.webp", "img/139.webp", "img/14.webp", "img/140.webp", "img/141.webp", "img/142.webp", "img/143.webp", "img/144.webp", "img/145.webp", "img/146.webp", "img/147.webp", "img/148.webp", "img/149.webp", "img/15.webp", "img/150.webp", "img/151.webp", "img/152.webp", "img/153.webp", "img/154.webp", "img/155.webp", "img/156.webp", "img/157.webp", "img/158.webp", "img/159.webp", "img/16.webp", "img/160.webp", "img/161.webp", "img/162.webp", "img/163.webp", "img/164.webp", "img/165.webp", "img/166.webp", "img/167.webp", "img/168.webp", "img/169.webp", "img/17.webp", "img/170.webp", "img/171.webp", "img/172.webp", "img/173.webp", "img/174.webp", "img/175.webp", "img/176.webp", "img/177.webp", "img/178.webp", "img/179.webp", "img/18.webp", "img/180.webp", "img/181.webp", "img/182.webp", "img/183.webp", "img/184.webp", "img/185.webp", "img/186.webp", "img/187.webp", "img/188.webp", "img/189.webp", "img/19.webp", "img/190.webp", "img/191.webp", "img/192.webp", "img/193.webp", "img/194.webp", "img/195.webp", "img/196.webp", "img/197.webp", "img/198.webp", "img/199.webp", "img/2.webp", "img/20.webp", "img/200.webp", "img/201.webp", "img/202.webp", "img/203.webp", "img/204.webp", "img/205.webp", "img/206.svg", "img/207.webp", "img/208.webp", "img/209.webp", "img/21.svg", "img/210.webp", "img/211.webp", "img/212.webp", "img/213.webp", "img/214.webp", "img/215.webp", "img/216.webp", "img/217.webp", "img/22.webp", "img/23.webp", "img/24.webp", "img/25.webp", "img/26.webp", "img/27.webp", "img/28.webp", "img/29.webp", "img/3.webp", "img/30.webp", "img/31.webp", "img/32.webp", "img/33.webp", "img/34.webp", "img/35.webp", "img/36.webp", "img/37.webp", "img/38.webp", "img/39.webp", "img/4.webp", "img/40.webp", "img/41.webp", "img/42.webp", "img/43.webp", "img/44.webp", "img/45.webp", "img/46.webp", "img/47.webp", "img/48.webp", "img/49.webp", "img/5.webp", "img/50.webp", "img/51.webp", "img/52.webp", "img/53.webp", "img/54.webp", "img/55.webp", "img/56.webp", "img/57.webp", "img/58.webp", "img/59.webp", "img/6.webp", "img/60.webp", "img/61.webp", "img/62.webp", "img/63.webp", "img/64.webp", "img/65.webp", "img/66.webp", "img/67.webp", "img/68.webp", "img/69.webp", "img/7.webp", "img/70.webp", "img/71.webp", "img/72.webp", "img/73.webp", "img/74.webp", "img/75.webp", "img/76.webp", "img/77.webp", "img/78.webp", "img/79.webp", "img/8.webp", "img/80.webp", "img/81.webp", "img/82.webp", "img/83.webp", "img/84.webp", "img/85.webp", "img/86.webp", "img/87.webp", "img/88.webp", "img/89.webp", "img/9.webp", "img/90.webp", "img/91.webp", "img/92.webp", "img/93.webp", "img/94.webp", "img/95.webp", "img/96.webp", "img/97.webp", "img/98.webp"];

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
