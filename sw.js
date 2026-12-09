// 离线缓存：联网时取最新并存一份，断网时用存下的
const CACHE = 'plaza-demo-fb1384daae';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "%E5%BC%BA%E7%A4%BE%E4%BA%A4-%E5%9B%9B%E9%A1%B5-%E6%B8%85%E7%88%BD%E7%89%88.html", "%E5%BC%BA%E7%A4%BE%E4%BA%A4-%E5%9B%9B%E9%A1%B5-%E7%83%AD%E9%97%B9%E7%89%88.html", "%E7%94%A8%E6%88%B7%E7%94%BB%E5%83%8F%E4%B8%8E%E4%BD%93%E9%AA%8C%E5%9C%B0%E5%9B%BE.html"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
