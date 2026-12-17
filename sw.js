// Service worker Soiree Manga
const VERSION = 'mp-pro-v5b';
const FILES = [
  './','./index.html','./manifest.webmanifest',
  './theme-pro.css','./pro-enhance.js',
  './icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./icons/logo.svg',
  './peerjs.min.js',
  './fonts/bricolage-grotesque-latin-800-normal.woff2',
  './fonts/dm-sans-latin-400-normal.woff2',
  './fonts/dm-sans-latin-700-normal.woff2',
  './fonts/dm-sans-latin-900-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/index.html') || url.pathname.endsWith('/Manga-Party/') || url.pathname.endsWith('/Manga-Party')) {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(r => { caches.open(VERSION).then(c => c.put('./index.html', r.clone())); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(cached =>
      cached || fetch(req).then(r => {
        const copy = r.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
        return r;
      }).catch(() => cached)
    )
  );
});
