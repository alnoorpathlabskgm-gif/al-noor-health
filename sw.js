// Deliberately do not cache patient pages, API responses, authentication tokens, or reports.
self.addEventListener("install", event => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Network only. Never persist sensitive patient information in the service-worker cache.
  event.respondWith(fetch(event.request));
});