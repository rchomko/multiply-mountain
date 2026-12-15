// Multiply Mountain offline cache. The version changes whenever any file changes.
const CACHE = 'mm-b83060065c';
const FILES = ["./", "index.html", "manifest.webmanifest", "fonts/fonts.css", "fonts/fredoka-0.woff2", "fonts/nunito-1.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // the page itself: try the network for updates (3 s at most), else use the saved copy
    const net = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put('index.html', c)); } return r; });
    const slow = new Promise(res => setTimeout(() => res(null), 3000));
    e.respondWith(Promise.race([net.catch(() => null), slow]).then(r => r || caches.match('index.html')).then(r => r || net));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
