// Bewaar de complete app lokaal; geen externe afhankelijkheden.
const CACHE = 'las-vegas-referee-v1.3';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('las-vegas-referee-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
 if (req.mode === 'navigate') {
  event.respondWith(fetch(req).then(response => {
   if (response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put('./index.html',copy))); }
   return response;
  }).catch(() => caches.match('./index.html')));
 } else {
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
 }
});