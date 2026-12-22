/* DayDesk service worker: cache-first for the app shell so it opens offline. */
const CACHE = 'daydesk-v24';
const ASSETS = [
  './', './index.html', './assets/css/app.css',
  './assets/js/recover.js', './assets/js/config.js', './assets/js/store.js', './assets/js/i18n.js',
  './assets/js/games.js', './assets/js/ward.js', './assets/js/app.js',
  './assets/favicon.svg', './manifest.webmanifest', './assets/audio/done.mp3',
  './assets/data/quran-meta.json', './assets/data/page/001.json', './assets/data/page/002.json',
  './assets/fonts/amiri-0.woff2', './assets/fonts/amiri-1.woff2', './assets/fonts/fonts.css', './assets/fonts/plex-0.woff2', './assets/fonts/plex-1.woff2', './assets/fonts/plex-2.woff2', './assets/fonts/plex-3.woff2', './assets/fonts/plex-4.woff2', './assets/fonts/plex-5.woff2', './assets/fonts/plex-6.woff2', './assets/fonts/plex-7.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    /* cache:'reload' skips the browser's 10-minute HTTP cache, so a deploy is picked up at once */
    await Promise.all(ASSETS.map(u => fetch(new Request(u, { cache: 'reload' }))
      .then(r => (r && r.ok ? c.put(u, r) : null)).catch(() => null)));
    await self.skipWaiting();
  })());
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; /* let Supabase + fonts go straight to the network */
  /* network-first, cache as the fallback, so a deploy is picked up on the next load */
  e.respondWith(
    fetch(req, { cache: 'reload' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
  );
});

/* ── push reminders ─────────────────────────────────────────────────── */
self.addEventListener('push', event => {
  let data = { title: 'DayDesk', body: 'You have something due.' };
  try { if (event.data) data = Object.assign(data, event.data.json()); } catch {}
  event.waitUntil(self.registration.showNotification(data.title || 'DayDesk', {
    body: data.body || '',
    icon: './assets/favicon.svg',
    badge: './assets/favicon.svg',
    tag: data.tag || 'daydesk-reminder',
    data: { url: data.url || './#today' },
    vibrate: [80, 40, 80]
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || './#today';
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) { c.navigate(target); return c.focus(); } }
    return self.clients.openWindow(target);
  })());
});
