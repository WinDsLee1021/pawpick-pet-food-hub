const CACHE_NAME = 'pawpick-pwa-v6';

// Lightweight App Shell precache for instant 4G first install;
// Product packaging images (./assets/images/*.jpg) are cached on demand via Stale-While-Revalidate.
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest?v=4',
  './styles/tokens.css',
  './styles/main.css',
  './data/products.js',
  './js/app.js',
  './assets/icons/favicon.png?v=4',
  './assets/icons/apple-touch-icon.png?v=4',
  './assets/icons/icon-192.png?v=4',
  './assets/icons/icon-512.png?v=4',
  './assets/icons/icon-maskable-512.png?v=4',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);

      event.waitUntil(networkFetch);
      return cached || networkFetch;
    })
  );
});
