const CACHE = 'myday-shell-v84';
const SHELL = ['./', './index.html', './ocr.html?v=20261130.3', './design-system.css?v=20261201.22', './apple-ui.js?v=20261201.20', './schedule-lab.js?v=20261201.15', './backend-config.js', './manifest.webmanifest', './icon.svg', './icon-180.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    // Cache each document under its own URL. Storing every navigation under the
    // fixed './index.html' key poisoned the offline app shell: after visiting
    // ocr.html offline, that page was served for every navigation, locking the
    // user out of the planner until connectivity returned.
    event.respondWith(fetch(event.request).then(response => {
      if (!response.ok) return response;
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request).then(matched => matched || caches.match('./index.html'))));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  })));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windows => {
    const app = windows.find(client => new URL(client.url).origin === self.location.origin);
    return app ? app.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
