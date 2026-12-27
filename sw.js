const CACHE_NAME = 'pawpick-pwa-v4';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest?v=3',
  './styles/tokens.css',
  './styles/main.css',
  './data/products.js',
  './js/app.js',
  './assets/icons/favicon.png?v=3',
  './assets/icons/apple-touch-icon.png?v=3',
  './assets/icons/icon-192.png?v=3',
  './assets/icons/icon-512.png?v=3',
  './assets/icons/icon-maskable-512.png?v=3',
  './assets/images/cat_can_pate.jpg',
  './assets/images/cat_can_tuna.jpg',
  './assets/images/cat_can_beef.jpg',
  './assets/images/cat_can_chicken.jpg',
  './assets/images/cat_can_nu4pet.jpg',
  './assets/images/cat_can_heromama.jpg',
  './assets/images/cat_supp_aixia.jpg',
  './assets/images/cat_supp_ciao.jpg',
  './assets/images/cat_puree_tuna.jpg',
  './assets/images/cat_puree_scallop.jpg',
  './assets/images/puree_dogcatstar.jpg',
  './assets/images/dog_puree_ciao.jpg',
  './assets/images/dog_can_beef.jpg',
  './assets/images/dog_can_lamb.jpg',
  './assets/images/dog_can_dogcatstar.jpg',
  './assets/images/dog_can_ziwi.jpg',
  './assets/images/freeze_dried_cubes.jpg',
  './assets/images/freeze_dried_salmon.jpg',
  './assets/images/freeze_dried_feline.jpg',
  './assets/images/dog_jerky_chicken.jpg',
  './assets/images/dog_jerky_duck.jpg',
  './assets/images/dog_jerky_doggyman.jpg',
  './assets/images/cat_can_cherie.jpg',
  './assets/images/cat_can_granatapet.jpg',
  './assets/images/cat_can_munchee.jpg',
  './assets/images/cat_supp_unicharm.jpg',
  './assets/images/cat_puree_sheba.jpg',
  './assets/images/dog_can_natural10.jpg',
  './assets/images/freeze_dried_petcook.jpg',
  './assets/images/jerky_xingfu.jpg',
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
