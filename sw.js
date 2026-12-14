// Funziona offline: risponde dalla cache e intanto aggiorna i file in sottofondo.
// Quando cambia VERSIONE, il nuovo service worker scarica i file freschi e la pagina
// si ricarica da sola (vedi "controllerchange" in index.html).
// Cambia VERSIONE a ogni pubblicazione, e aggiungi qui i file nuovi.
const VERSIONE = 'spesa-v27';
const FILE = [
  './', './index.html', './catalogo.js', './manifest.webmanifest', './icona.svg',
  './icona-192.png', './icona-512.png', './apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' = dalla rete, non dalla cache HTTP del browser (GitHub Pages la tiene 10 minuti).
  e.waitUntil(
    caches.open(VERSIONE)
      .then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((chiavi) => Promise.all(chiavi.filter((k) => k !== VERSIONE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSIONE).then(async (cache) => {
      const inCache = await cache.match(req, { ignoreSearch: true });
      const daRete = fetch(req.url, { cache: 'no-cache' })
        .then((r) => { if (r.ok) cache.put(req, r.clone()); return r; })
        .catch(() => inCache);
      if (inCache) {
        e.waitUntil(daRete);
        return inCache;
      }
      return daRete;
    }),
  );
});
