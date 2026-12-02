// Service worker del Tablero de citas (AS Barbershop).
// Hace que la app instalada en inicio se actualice sola al cerrar y abrir:
// la página siempre se pide primero a la red (si hay internet) y solo usa
// la copia guardada cuando no hay conexión. Así cualquier cambio publicado
// aparece al reabrir, sin quitar y volver a poner el ícono.
// Solo maneja archivos del mismo sitio (nunca las llamadas a Supabase).
const CACHE_NAME = 'tablero-citas-v1';
const CORE = ['./', './index.html', './apple-touch-icon.png', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== 'GET') return;
  const isPage = event.request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');
  if (isPage) {
    // Página: primero la red, si falla la copia guardada.
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' }).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
    );
  } else {
    // Ícono y manifiesto: primero la copia guardada, si no está se pide a la red.
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }))
    );
  }
});
