const cachePrefix = 'baki-app-';
const cacheName = cachePrefix + 'v2';
const home = new URL('./index.html', self.registration.scope).href;
const shell = [
  './', './index.html', './manifest.webmanifest', './assets/app.js', './assets/style.css',
  './assets/tokyo-dusk.webp', './assets/bibd-pond.webp', './assets/icon-192.png', './assets/icon-512.png',
  './assets/icon-maskable-512.png', './assets/apple-touch-icon.png'
];
const appFiles = new Set(shell.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName);
    await Promise.all(previous.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const navigation = request.mode === 'navigate';
  if (!navigation && !appFiles.has(request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const key = navigation ? home : request.url;
    try {
      // Fetch updates first; cached files keep the app usable offline.
      const response = await fetch(request);
      if (response.ok) {
        await cache.put(key, response.clone());
        return response;
      }
      return (await cache.match(key)) || response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
