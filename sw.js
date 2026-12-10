/* Offline cache: network-first (fresh online), the cache when offline or when the network is slow */
var CACHE = 'umlaut-v49';
var ASSETS = [
  './', 'index.html', 'css/app.css',
  'js/data/dsl.js', 'js/data/b1.js', 'js/data/b2.js', 'js/data/b1x.js', 'js/data/b2x.js',
  'js/data/more-b1.js', 'js/data/more-b2.js', 'js/data/c1.js', 'js/data/context.js', 'js/data/tips-plus.js', 'js/data/chapters.js', 'js/data/words.js', 'js/data/plurals.js', 'js/data/ref.js', 'js/data/why.js', 'js/data/c1-plus.js', 'js/data/c1-more.js', 'js/data/match-notes.js', 'js/data/fix.js', 'js/data/texts.js', 'js/data/topics.js', 'js/data/sent-zh.js', 'js/data/en/b1.js', 'js/data/en/b2.js', 'js/data/en/c1.js', 'js/data/en/words.js', 'js/vocab.js', 'js/store.js', 'js/i18n.js', 'js/sound.js', 'js/backup.js', 'js/lesson.js', 'js/errors.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Network first, but on a slow network (no answer within NET_WAIT) the cached copy is used;
// the network answer still updates the cache for the next start.
// After one slow or failed request, the next ones in the following SLOW_FOR take the cache at once.
var NET_WAIT = 3000, SLOW_FOR = 30000, slowUntil = 0;
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  function cached() {
    return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      return hit || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined);
    });
  }
  var net = fetch(e.request, { cache: 'no-cache' });
  // keep the worker alive until the fresh copy is stored, even when the cache already answered
  e.waitUntil(net.then(function (res) {
    if (res && res.ok) { var copy = res.clone(); return caches.open(CACHE).then(function (c) { return c.put(e.request, copy); }); }
  }).catch(function () {}));
  e.respondWith(new Promise(function (resolve, reject) {
    var done = false;
    function give(r) { if (!done && r) { done = true; resolve(r); } }
    var timer = setTimeout(function () { slowUntil = Date.now() + SLOW_FOR; cached().then(give); }, Date.now() < slowUntil ? 0 : NET_WAIT);
    net.then(function (res) { clearTimeout(timer); give(res); }, function () {
      clearTimeout(timer); slowUntil = Date.now() + SLOW_FOR;
      cached().then(function (hit) { if (hit) give(hit); else if (!done) { done = true; reject(new TypeError('offline')); } });
    });
  }));
});
