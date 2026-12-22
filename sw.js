/* Offline cache, cache first: starts never wait for the network; a new CACHE version is fetched in the background */
var CACHE = 'umlaut-v74';
var ASSETS = [
  './', 'index.html', 'css/app.css',
  'js/data/dsl.js', 'js/data/b1.js', 'js/data/b2.js', 'js/data/b1x.js', 'js/data/b2x.js',
  'js/data/more-b1.js', 'js/data/more-b2.js', 'js/data/c1.js', 'js/data/context.js', 'js/data/tips-plus.js', 'js/data/chapters.js', 'js/data/words.js', 'js/data/plurals.js', 'js/data/ref.js', 'js/data/why.js', 'js/data/c1-plus.js', 'js/data/c1-more.js', 'js/data/match-notes.js', 'js/data/fix.js', 'js/data/texts.js', 'js/data/topics.js', 'js/data/a1a2.js', 'js/data/bank-a.js', 'js/data/bank-b1.js', 'js/data/bank-b2.js', 'js/data/sent-zh.js', 'js/data/en/b1.js', 'js/data/en/b2.js', 'js/data/en/c1.js', 'js/data/en/words.js', 'js/data/en/a1a2.js', 'js/vocab.js', 'js/store.js', 'js/i18n.js', 'js/sound.js', 'js/backup.js', 'js/sync.js', 'js/viewport.js', 'js/lesson.js', 'js/errors.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'lib/qrcode-generator-2.0.4.js', 'lib/jsqr-1.4.0.js'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    // only this app's old versions: other apps on the same address (Itinera) keep their caches
    return Promise.all(keys.filter(function (k) { return /^(umlaut|grammatik)-v/.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Cache first: every file of this version was stored at install, so a start needs no network at all.
// A new version (new CACHE name in a new sw.js) is downloaded in the background and used from the next start.
// Files not in ASSETS are fetched once and kept.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return e.request.mode === 'navigate' ? caches.match('index.html') : Response.error();
    });
  }));
});
