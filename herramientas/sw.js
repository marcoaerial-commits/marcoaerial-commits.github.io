/* Permite usar las herramientas sin internet. Con conexión siempre carga la versión más nueva. */
const CACHE = 'herramientas-v4';
const BASE = ['/herramientas/', '/herramientas/rates/', '/herramientas/nd/', '/herramientas/vuelo/',
  '/herramientas/vuelo/manifest.webmanifest', '/herramientas/vuelo/icono-192.png', '/herramientas/vuelo/aerodromos.json', '/herramientas/vuelo/lib/leaflet.js', '/herramientas/vuelo/lib/leaflet.css',
  '/herramientas/img/vuelo-1.webp', '/herramientas/img/vuelo-2.webp', '/herramientas/img/vuelo-3.webp',
  '/herramientas/rates/manifest.webmanifest', '/herramientas/nd/manifest.webmanifest',
  '/herramientas/rates/icono-192.png', '/herramientas/nd/icono-192.png', '/herramientas/instalar.js', '/assets/logo-blanco.png',
  '/herramientas/img/nd-1.webp', '/herramientas/img/nd-2.webp', '/herramientas/img/nd-3.webp', '/herramientas/img/rates-1.webp', '/herramientas/img/rates-2.webp', '/herramientas/img/rates-3.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('herramientas-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && BASE.includes(u.pathname)) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(u.pathname, c))); }
    return r;
  }).catch(() => caches.match(u.pathname).then(r => r || Response.error())));
});
