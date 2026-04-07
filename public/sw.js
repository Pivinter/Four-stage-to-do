// Service Worker — кешує застосунок для офлайн роботи
const CACHE = 'planner-v1';
const ASSETS = [
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
];

// Встановлення — кешуємо всі файли
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Активація — видаляємо старий кеш
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Перехоплення запитів — спочатку кеш, потім мережа
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(response => {
        // Кешуємо нові успішні відповіді
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
        }
        return response;
      }).catch(() => cached); // Якщо немає мережі — повертаємо кеш
    })
  );
});
