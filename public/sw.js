/* Mirador Sur PWA service worker - v2026.09.09 */
const VERSION = 'miradorsurpark-v2026.09.09';
const SHELL = ['/', '/es', '/es/', '/es/index.html', '/icons/icon.svg', '/icons/icon-192.png', '/icons/icon-512.png', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Keep these pages out of the shared offline home cache.
  const route = /^\/(es|en|zh)\/(?:travel-map|privacy-policy|terms-of-service)(?:\/|\.html|\/index\.html)?$/.exec(url.pathname);
  if (route) {
    const locale = route[1];
    const messages = {
      es: 'Sin conexión. Vuelve a conectarte e inténtalo de nuevo.',
      en: 'You’re offline. Reconnect and try again.',
      zh: '当前离线。请重新连接网络后再试。',
    };
    const message = messages[locale];
    event.respondWith(
      fetch(request, { cache: 'no-store' }).catch(() => new Response(
        `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${message}</title></head><body><main><h1>${message}</h1></main></body></html>`,
        {
          status: 503,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Language': locale,
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex',
          },
        }
      ))
    );
    return;
  }

  // Network-first for navigation requests so visitors always get fresh content.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put('/es', copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/es') || caches.match('/'))
        )
    );
    return;
  }

  // Cache-first for the rest (images, icons, static assets).
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
    )
  );
});
