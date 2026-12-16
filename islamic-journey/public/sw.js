/* Islamic Journey service worker. Versi naik setiap rilis agar cache lama dibersihkan. */
const VERSION = "ij-v3";
const SHELL = `${VERSION}-shell`;
const STATIC = `${VERSION}-static`;
const QURAN = "ij-quran"; // tidak ikut versi: isi Al-Qur'an yang sudah diunduh tetap ada setelah update
const PRECACHE = ["/", "/offline", "/quran", "/jadwal", "/kiblat", "/doa", "/dzikir", "/dzikir/tasbih", "/tracker", "/ramadan", "/pengaturan", "/menu", "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL).then((c) => Promise.all(PRECACHE.map((u) => c.add(u).catch(() => undefined)))),
  );
  // Tidak memanggil skipWaiting: pengguna memilih kapan memuat versi baru.
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== QURAN && !k.startsWith(VERSION)).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

async function cacheFirst(req, name) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) (await caches.open(name)).put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const net = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => undefined);
  return hit || (await net) || new Response(JSON.stringify({ error: "Anda sedang luring dan surah ini belum diunduh." }), { status: 503, headers: { "Content-Type": "application/json" } });
}

async function networkFirstPage(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req, { ignoreSearch: true })) || (await cache.match("/offline")) || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === "navigate") return event.respondWith(networkFirstPage(req));
    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
      return event.respondWith(cacheFirst(req, STATIC));
    }
    if (url.pathname.startsWith("/api/quran/surat")) return event.respondWith(staleWhileRevalidate(req, QURAN));
    return; // API lain (lisensi, sinkronisasi, tafsir) selalu lewat jaringan
  }
  if (url.hostname === "fonts.gstatic.com") return event.respondWith(cacheFirst(req, STATIC));
});

// Pengingat salat dari server (/api/cron/push) saat aplikasi tertutup.
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }
  const title = typeof data.title === "string" ? data.title : "Islamic Journey";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: typeof data.body === "string" ? data.body : "",
      tag: typeof data.tag === "string" ? data.tag : "salat",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      data: { url: typeof data.url === "string" && data.url.startsWith("/") ? data.url : "/jadwal" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/jadwal";
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow(url))),
  );
});
