// Service worker : met l'appli en cache pour qu'elle marche hors ligne.
// Change VERSION à chaque grosse modif pour forcer la mise à jour (le déploiement le fait tout seul).
const VERSION = 'mp-v6-__BUILD__';
const FILES = ['./', './index.html', './i18n.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/icon-180.png', './icons/logo.svg', './peerjs.min.js', './fonts/bricolage-grotesque-latin-800-normal.woff2', './fonts/dm-sans-latin-400-normal.woff2', './fonts/dm-sans-latin-700-normal.woff2', './fonts/dm-sans-latin-900-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Pages : réseau d'abord (pour avoir la dernière version), cache si hors ligne.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => { caches.open(VERSION).then(c => c.put('./index.html', r.clone())); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  // Traductions (lang/xx.json) : gardées en cache à la première lecture, pour marcher hors ligne.
  if (url.pathname.includes('/lang/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
