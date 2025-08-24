const CACHE_NAME = 'lunoxx-cache-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/add-page.html',
  '/prix.json',
  '/revenu.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache ouvert');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Écoute des messages push de Firebase
self.addEventListener('push', (event) => {
  const payload = event.data.json();
  const title = payload.notification.title || 'Nouvelle notification';
  const options = {
    body: payload.notification.body || '',
    icon: '/icon-192.png'
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Écoute du clic sur une notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('https://lunoxx-crypto.github.io')
  );
});