// Funziona offline: risponde dalla cache e intanto aggiorna i file in sottofondo
// (le modifiche al sito arrivano alla riapertura successiva).
// Cambia VERSIONE quando aggiungi o rinomini file.
const VERSIONE = 'spesa-v12';
const FILE = [
  './', './index.html', './catalogo.js', './manifest.webmanifest', './icona.svg',
  './icona-192.png', './icona-512.png', './apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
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
      const daRete = fetch(req)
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
