/* Harsha Factory OS — offline shell.
   Caches the app itself so it opens with no internet.
   It never caches Supabase traffic; sync always talks to the network. */
const CACHE = 'factory-os-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './manifest-cutter.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept Supabase or any cross-origin API traffic.
  if (url.origin !== location.origin) return;

  // Network-first for the app itself, so a redeploy is picked up when online,
  // but the cached copy still opens when the line is down.
  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
  );
});
