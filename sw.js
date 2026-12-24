/* Lightweight PWA Service Worker for main.d3m021i1p92bhz.amplifyapp.com (v30) */
var CACHE_NAME = 'zjzy-static-v30';
var PRECACHE = [
  '/',
  '/deals/',
  '/deals/ai-free-api/',
  '/deals/free-cloud-hosting/',
  '/tools/subsidy-calc/',
  '/tools/id-photo/',
  '/tools/pdf-merge/',
  '/tools/watermark/',
  '/tools/image-compress/',
  '/guide/webp-compress/',
  '/guide/pdf-copy-fix/',
  '/styles.css?v=30',
  '/ai-advisor.js?v=15',
  '/app.js?v=14',
  '/qr.js?v=13',
  '/tools-extra.js?v=13',
  '/tools-v4.js?v=15',
  '/deals.js?v=13',
  '/subsidy-calc.js?v=16',
  '/id-photo.js?v=15',
  '/pdf-merge.js?v=15',
  '/site.webmanifest'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML navigations so deployments show up immediately
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (m) { return m || caches.match('/'); });
      })
    );
    return;
  }

  // Stale-while-revalidate for static assets so updates propagate cleanly while keeping offline support
  event.respondWith(
    caches.match(req).then(function (cached) {
      var networkFetch = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || networkFetch;
    })
  );
});
