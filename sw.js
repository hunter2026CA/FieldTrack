/* FieldTrack v14.5.4: app-shell and library caching only. Map tiles and weather stay network-only. */
'use strict';
const SHELL_CACHE = 'fieldtrack-shell-v14.5.4';
const LIBRARY_CACHE = 'fieldtrack-libraries-v1';
const SHELL_URLS = ['./', './index.html', './manifest.webmanifest', './fieldtrack-icon.svg'];
const LIBRARY_HOSTS = new Set(['unpkg.com']);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(SHELL_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('fieldtrack-shell-') && key !== SHELL_CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith((async () => {
        try {
          const response = await fetch(request);
          if (response.ok) (await caches.open(SHELL_CACHE)).put('./index.html', response.clone());
          return response;
        } catch (_) {
          return (await caches.match('./index.html')) || Response.error();
        }
      })());
      return;
    }
    if (url.pathname.endsWith('/manifest.webmanifest') || url.pathname.endsWith('/fieldtrack-icon.svg')) {
      event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
    }
    return;
  }
  // Cache only the JavaScript/CSS libraries needed to initialise the app. Never cache map tiles here.
  if (LIBRARY_HOSTS.has(url.hostname) && /\.(?:js|css)(?:$|\?)/i.test(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(LIBRARY_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok || response.type === 'opaque') await cache.put(request, response.clone());
        return response;
      } catch (_) {
        return cached || Response.error();
      }
    })());
  }
  // OSM, terrain, satellite, Crown Land and weather requests deliberately remain network-only.
});
