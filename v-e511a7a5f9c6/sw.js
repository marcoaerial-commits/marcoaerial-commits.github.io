/* Permite usar las herramientas sin internet. Con conexión siempre carga la versión más nueva. */
const CACHE = 'herramientas-v1';
const BASE = ['/v-e511a7a5f9c6/', '/v-e511a7a5f9c6/rates/', '/v-e511a7a5f9c6/nd/',
  '/v-e511a7a5f9c6/rates/manifest.webmanifest', '/v-e511a7a5f9c6/nd/manifest.webmanifest',
  '/v-e511a7a5f9c6/rates/icono-192.png', '/v-e511a7a5f9c6/nd/icono-192.png', '/assets/logo-blanco.png'];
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
