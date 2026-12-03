/* Guarda la app en el celular para que abra sin internet.
 * Cambia VERSION cada vez que publiques cambios en index.html. */
const VERSION = 'puerta-v2';
const ARCHIVOS = ['./', './index.html', './jsQR.js', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Apps Script siempre va directo a internet

  if (req.mode === 'navigate') {
    // Página: intenta la versión nueva (máx. 3 s); si no hay señal, usa la guardada
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const red = await Promise.race([
          fetch(req),
          new Promise((_, no) => setTimeout(() => no(new Error('lento')), 3000)),
        ]);
        if (red && red.ok) cache.put('./index.html', red.clone());
        return red;
      } catch (err) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Resto (jsQR, ícono, manifest): primero lo guardado
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
      if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone()));
      return r;
    }))
  );
});
