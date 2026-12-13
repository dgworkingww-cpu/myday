const CACHE = 'myday-shell-v85';
const SHELL = ['./', './index.html', './ocr.html?v=20261213.1', './workspace-theme.css?v=20261213.1', './design-system.css?v=20261212.1', './apple-ui.js?v=20261212.1', './schedule-lab.js?v=20261212.1', './backend-config.js', './manifest.webmanifest', './icon.svg', './icon-180.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('myday-shell-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

const scope = new URL(self.registration.scope);
const indexPath = new URL('index.html', scope).pathname;
const ocrPath = new URL('ocr.html', scope).pathname;
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (event.request.mode === 'navigate') {
    // These are static documents. Entry-point query parameters only select a
    // client mode or refresh the Telegram URL, so keep one cache key per page.
    const shell = url.pathname === ocrPath ? SHELL.find(asset => asset.startsWith('./ocr.html?'))
      : url.pathname === scope.pathname || url.pathname === indexPath ? './index.html' : null;
    if (!shell) return;
    event.respondWith((async () => {
      let response;
      try {
        response = await fetch(event.request);
      } catch {
        return await (await caches.open(CACHE)).match(shell) || Response.error();
      }
      if (response.ok && !response.redirected) {
        try {
          const cache = await caches.open(CACHE);
          await cache.put(shell, response.clone());
        } catch { /* A cache write failure must not block an online page. */ }
      }
      return response;
    })());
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
