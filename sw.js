// The previous site installed an offline service worker at this address.
// This replacement removes it and its caches, so returning visitors see the
// current site. Keep it until old visitors have plausibly all been back.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.clients.claim();
      const pages = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      for (const page of pages) page.navigate(page.url).catch(() => {});
    })(),
  );
});
