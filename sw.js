const CACHE_NAME = 'circle-pwa-v9.2';
const CORE_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const BYPASS_HOSTS = [
  'firebaseio.com',
  'firebasedatabase.app',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'firebase.googleapis.com',
  'apis.google.com',
  'accounts.google.com',
  'generativelanguage.googleapis.com',
  'api.cloudinary.com',
  'api.microlink.io',
  'api.qrserver.com',
  'api.mymemory.translated.net',
  'api.giphy.com',
  'ourludo0.netlify.app'
];

const CDN_CACHE_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'www.gstatic.com',
  'cdn.jsdelivr.net',
  'esm.sh'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(CORE_SHELL.map((asset) => cache.add(asset)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function matchAppShell(req) {
  return (await caches.match(req, { ignoreSearch: true }))
    || (await caches.match('./index.html'))
    || (await caches.match('./'));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (BYPASS_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith('.' + host))) return;

  // Navigation or HTML requests: network-first, fall back to cached shell offline
  if (req.mode === 'navigate' || (url.origin === self.location.origin && (url.pathname.endsWith('.html') || url.pathname.endsWith('/')))) {
    event.respondWith(
      fetch(req).then(async (res) => {
        if (res && res.ok) {
          const copy1 = res.clone();
          const copy2 = res.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, copy1).catch(() => {});
            cache.put('./', copy2).catch(() => {});
          }).catch(() => {});
          return res;
        }
        const fallback = await matchAppShell(req);
        return fallback || res;
      }).catch(async () => {
        const fallback = await matchAppShell(req);
        return fallback || new Response('Offline — please reconnect to load Circle.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
    );
    return;
  }

  // Same-origin static assets & trusted UI/SDK CDNs: stale-while-revalidate (never resolve to undefined)
  const isCdn = CDN_CACHE_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h));
  if (url.origin === self.location.origin || isCdn) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req).then((res) => {
          if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => cached || Response.error());
        return cached || networkFetch;
      })
    );
  }
});

self.addEventListener('push', (event) => {
  let payload = { title: 'Circle', body: 'New message' };
  try {
    if (event.data) {
      const text = event.data.text();
      try {
        const parsed = JSON.parse(text);
        payload = Object.assign(payload, parsed);
      } catch (e) {
        if (text) payload.body = text;
      }
    }
  } catch (e) {}

  event.waitUntil(
    self.registration.showNotification(payload.title || 'Circle', {
      body: payload.body || 'New message',
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: payload.tag || 'circle-msg',
      data: payload.data || {}
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const notifData = event.notification.data || {};
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          try { client.postMessage({ type: 'circle-notif-click', data: notifData }); } catch (e) {}
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
