// Minimal service worker so Chrome treats the page as an installable app.
// It always goes to the network, so updates show up as soon as they are published.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) {
    e.respondWith(fetch(e.request));
  }
});
