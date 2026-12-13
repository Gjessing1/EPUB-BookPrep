const CACHE_PREFIX = 'bookprep-shell-';
const SHELL_CACHE = `${CACHE_PREFIX}v2`;

// Static files that make up the app shell
const SHELL_ASSETS = [
  './',
  'index.html',
  'styles.css',
  'main.js',
  'manifest.json',
  'icons/icon.svg',
  'favicon-32.png',
  'favicon-192.png',
  'favicon-512.png',
].map(path => new URL(path, self.registration.scope).href);

// ── Install: pre-cache the shell ─────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// ── Activate: drop stale caches ──────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== SHELL_CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// ── Fetch ─────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;
  // BookPrep may share an origin with another site. Cache only this app's shell.
  if (request.method !== 'GET' || !SHELL_ASSETS.includes(request.url)) return;
  event.respondWith(
    caches.open(SHELL_CACHE)
      .then(cache => cache.match(request))
      .then(cached => cached || fetch(request))
  );
});
