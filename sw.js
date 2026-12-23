'use strict';

const scope = new URL(self.registration.scope);
const prefix = 'capybara-' + scope.pathname + '-';
const cacheName = prefix + 'actionverdener-1';
const pages = [
  './', './index.html', './manifest.webmanifest',
  './style.css?v=actionverdener', './install.js?v=hjemskjerm',
  './worlds.js?v=actionverdener', './usage.js?v=bruksinfo', './game.js?v=actionverdener',
  './scenery.js?v=actionverdener', './welcome.js?v=glimmeroyene', './lobby.js?v=actionverdener',
  './icons/capybara-180.png', './icons/capybara-192.png', './icons/capybara-512.png',
];
const knownFiles = new Set(pages.map(page => new URL(page, scope).href));

self.addEventListener('install', event => {
  const assets = pages.map(page => new Request(new URL(page, scope), {cache: 'reload'}));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  const appPage = request.mode === 'navigate' &&
    [scope.pathname, scope.pathname + 'index.html'].includes(url.pathname);
  if (!appPage && !knownFiles.has(url.href)) return;
  event.respondWith(fetch(request).catch(async error => {
    const cache = await caches.open(cacheName);
    const saved = await cache.match(appPage ? new URL('./index.html', scope) : request);
    if (saved) return saved;
    throw error;
  }));
});
