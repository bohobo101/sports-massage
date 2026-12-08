// Service worker. VERSION is stamped on every build, so people never keep the old app.
// Caches the app shell and built assets so the app works offline.
// Never reloads on its own: the new version waits until the person taps 'Update now' (never mid-lesson).
const VERSION = '__BUILD_VERSION__'; // stamped by scripts/stamp-sw.mjs on every build
const CACHE = `app-${VERSION}`;
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/favicon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  // No skipWaiting here: the page shows 'Update now' and asks first.
});

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  // Never cache Firebase's own auth pages, or sign-in breaks.
  if (url.pathname.startsWith('/__/')) return;
  // Pages: network first so updates arrive, cache as the offline fallback.
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).catch(() => caches.match('/index.html')));
    return;
  }
  // Assets: cache first, then save anything new.
  e.respondWith(
    caches.match(request).then((hit) => hit || fetch(request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(request, copy)); }
      return res;
    })),
  );
});
