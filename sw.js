const CACHE_NAME = "kas-digital-rt05";
const ASSETS_TO_CACHE = [
  "./",
  "index.html",
  "laporan-kas-keuangan.html.html",
    "laporan-kas-kegiatan.html",
	  "laporan.html",
  "style.css",
  "layout.js",
  "manifest.json",
  "images/logo.png",
  "images/icon-192.png",
  "images/icon-512.png"
];

// Install Service Worker & simpan cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {
        // Mengabaikan error jika salah satu file gambar belum ditambahkan
      });
    })
  );
  self.skipWaiting();
});

// Aktifkan & bersihkan cache lama
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

// Ambil data dari cache terlebih dahulu (Network First fallback ke Cache)
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
