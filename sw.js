/* Service worker: la app funciona sin internet una vez abierta. */
const VERSION = 'cuaderno-v1';
const FILES = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'fonts/poppins-latin-400-normal.woff2', 'fonts/poppins-latin-600-normal.woff2',
  'fonts/poppins-latin-700-normal.woff2', 'fonts/poppins-latin-700-italic.woff2',
  'img/portada.jpg', 'img/bautismo.jpg', 'img/vida-sencilla.jpg', 'img/buenos-amigos.jpg',
  'img/familia-unida.jpg', 'img/pueblo-feliz.jpg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
