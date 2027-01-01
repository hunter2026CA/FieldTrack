/* FieldTrack v15.0.2: resilient app-shell precache for GitHub Pages project paths.
   Basemap tiles and weather deliberately remain network-only. */
'use strict';
const SHELL_CACHE = 'fieldtrack-shell-v15.0.2';
const LIBRARY_CACHE = 'fieldtrack-libraries-v1';
const SCOPE_URL = self.registration.scope;
const INDEX_URL = new URL('index.html', SCOPE_URL).href;
const SHELL_URLS = [INDEX_URL, new URL('manifest.webmanifest', SCOPE_URL).href, new URL('fieldtrack-icon.svg', SCOPE_URL).href];
const LIBRARY_HOSTS = new Set(['unpkg.com','cdn.jsdelivr.net']);
const LIBRARY_URLS = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/esri-leaflet@3.0.15/dist/esri-leaflet.js',
  'https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.js',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // The document is the one required offline asset. Optional metadata/icon failures
    // must not abort installation of the worker on a project subpath.
    const page = await fetch(INDEX_URL, { cache: 'reload' });
    if (!page.ok) throw new Error(`FieldTrack shell precache failed: ${page.status}`);
    await cache.put(INDEX_URL, page);
    await Promise.all(SHELL_URLS.slice(1).map(async url => {
      try { const response = await fetch(url, { cache: 'reload' }); if (response.ok) await cache.put(url, response); }
      catch (_) { /* Optional asset; the cached app document remains usable. */ }
    }));
    const libraries = await caches.open(LIBRARY_CACHE);
    await Promise.all(LIBRARY_URLS.map(async url => {
      try { const response = await fetch(url, { cache: 'reload' }); if (response.ok) await libraries.put(url, response); }
      catch (_) { /* Library cache is best-effort; app shell still installs. */ }
    }));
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
          if (response.ok) (await caches.open(SHELL_CACHE)).put(INDEX_URL, response.clone());
          return response;
        } catch (_) {
          return (await caches.open(SHELL_CACHE)).match(INDEX_URL) || Response.error();
        }
      })());
      return;
    }
    if (SHELL_URLS.includes(request.url)) {
      event.respondWith((async () => {
        const cache = await caches.open(SHELL_CACHE);
        const hit = await cache.match(request.url);
        if (hit) return hit;
        return fetch(request);
      })());
    }
    return;
  }
  // Cache only essential app libraries. Never cache map tiles or weather responses.
  if (LIBRARY_HOSTS.has(url.hostname) && /\.(?:js|css)(?:$|\?)/i.test(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(LIBRARY_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok || response.type === 'opaque') await cache.put(request, response.clone());
      return response;
    })().catch(() => caches.match(request).then(hit => hit || Response.error())));
  }
  // OSM, terrain, satellite, Crown Land and weather requests deliberately remain network-only.
});
