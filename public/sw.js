// Padashala Offline-First Service Worker
const CACHE_NAME = 'padashala-v1';

// Static assets and shell to pre-cache on install
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './content/catalog.json'
];

// Install Event: pre-cache app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('Pre-cache error during install:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: clean up legacy caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event Strategy:
// 1. Navigation requests & HTML: Network-first, fallback to cache
// 2. catalog.json & .md notes: Network-first (to get latest updates), with immediate cache fallback when offline
// 3. Static assets (JS, CSS, fonts, SVG): Stale-While-Revalidate / Cache-First
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Ignore chrome-extension or other protocols
  if (!url.protocol.startsWith('http')) return;

  // For Markdown notes and Catalog: Network first with fast cache fallback
  if (url.pathname.endsWith('.md') || url.pathname.endsWith('catalog.json')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              // Cache clean URL without ephemeral query params if any
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // When offline, look in cache (try exact match or ignoreSearch)
          return caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            return new Response('# Offline Mode\n\nThis note is currently not cached for offline viewing.', {
              headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
            });
          });
        })
    );
    return;
  }

  // For HTML pages / Navigation: Network first, fall back to cached index.html
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((res) => res || caches.match(request)))
    );
    return;
  }

  // For Fonts, Stylesheets, Scripts, and Icons: Stale-While-Revalidate / Cache-First
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
