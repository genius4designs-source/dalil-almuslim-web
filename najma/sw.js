/* Service worker — مسارات نسبية بالكامل.
   اسم الكاش مبني على مسار التطبيق نفسه (scope) عشان لو التطبيق اتنقل لريبو أو مسار تاني
   على نفس الدومين، الكاشين ميخبطوش في بعض وميتمسحوش لبعض. */
const SCOPE_PATH = new URL('./', self.location).pathname.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const PREFIX = 'najma_' + SCOPE_PATH + '_';
const CACHE = PREFIX + 'v10';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './fonts/cairo.woff2', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png', './icons/favicon-64.png', './photos/gate.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(
    ks.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  }).catch(() => hit)));
});
