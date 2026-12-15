/* Belajar Ceria service worker: app shell offline, fonts and jsPDF cached on first use */
const V = 'bc-v4';
const SHELL = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png',
  'js/font.js', 'js/art.js', 'js/flat.js', 'js/core.js', 'js/engine.js', 'js/games.js', 'js/coding.js', 'js/story.js', 'js/body.js', 'js/color.js', 'js/studio.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const runtime = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || u.hostname === 'cdn.jsdelivr.net';
  if (u.origin !== location.origin && !runtime) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)) } return r }).catch(() => hit);
    return u.origin === location.origin ? (net.then(r => r || hit)) : (hit || net);
  }));
});
