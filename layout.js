// ======================================================
// PUSAT KONFIGURASI: UBAH <HEAD>, LOGO, MENU, & FOOTER DI SINI
// Semua file HTML yang memanggil file ini akan otomatis berubah!
// ======================================================

const SITE_CONFIG = {
  brandName: "KAS RT05",
  logoSrc: "images/logo.png",      // Ganti path gambar logo Anda di sini
  logoAlt: "Logo RT05",
  ctaText: "Lihat Laporan",
  ctaLink: "laporan-kas-keuangan.html",
  menu: [
    { name: "Beranda", url: "index.html" },
    { name: "Kas Iuaran", url: "laporan-kas-keuangan.html" },
    { name: "Kas Kegiatan", url: "laporan-kas-kegiatan.html" }
  ],
  footerText: "© 2027 KAS RT05 Digital Experience. "
};

// 1. Injeksi <head> otomatis (Viewport Mobile, PWA Manifest, Theme Color, Font, CSS)
(function injectHead() {
  const head = document.head;

  const appendMeta = (attrs) => {
    const meta = document.createElement("meta");
    Object.keys(attrs).forEach((k) => meta.setAttribute(k, attrs[k]));
    head.appendChild(meta);
  };

  if (!document.querySelector('meta[name="viewport"]')) {
    appendMeta({ name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" });
  }
  appendMeta({ name: "theme-color", content: "#0f111c" });
  appendMeta({ name: "apple-mobile-web-app-capable", content: "yes" });
  appendMeta({ name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" });
  appendMeta({ name: "apple-mobile-web-app-title", content: SITE_CONFIG.brandName });

  // Manifest PWA
  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = "manifest.json";
  head.appendChild(manifest);

  // Apple Touch Icon & Favicon
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/png";
  favicon.href = SITE_CONFIG.logoSrc;
  head.appendChild(favicon);

  const appleIcon = document.createElement("link");
  appleIcon.rel = "apple-touch-icon";
  appleIcon.href = "images/icon-192.png";
  head.appendChild(appleIcon);

  // Google Fonts (Plus Jakarta Sans)
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
  head.appendChild(fontLink);

  // CSS Utama
  const cssLink = document.createElement("link");
  cssLink.rel = "stylesheet";
  cssLink.href = "style.css";
  head.appendChild(cssLink);
})();

// 2. Registrasi Service Worker (Syarat PWA)
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// 3. Render Top Menu & Footer otomatis
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // --- RENDER TOP MENU ---
  const headerTarget = document.getElementById("site-header");
  if (headerTarget) {
    const menuItemsHTML = SITE_CONFIG.menu.map((item) => {
      const isActive = currentPage === item.url ? "active" : "";
      return `<a href="${item.url}" class="nav-link ${isActive}">${item.name}</a>`;
    }).join("");

    headerTarget.innerHTML = `
      <header class="navbar">
        <div class="container nav-container">
          <a href="index.html" class="brand" aria-label="${SITE_CONFIG.brandName}">
            <img src="${SITE_CONFIG.logoSrc}" alt="${SITE_CONFIG.logoAlt}" class="brand-logo-img">
          </a>

          <nav class="nav-links" id="nav-links">
            ${menuItemsHTML}
            <a href="${SITE_CONFIG.ctaLink}" class="btn-dark mobile-only-cta">
              ${SITE_CONFIG.ctaText}
            </a>
          </nav>

          <div class="nav-actions">
            <button id="pwa-install-btn" class="btn-install" hidden>
              Install App
            </button>
            <a href="${SITE_CONFIG.ctaLink}" class="btn-dark desktop-cta">
              ${SITE_CONFIG.ctaText}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </a>
            <button class="mobile-toggle" id="mobile-toggle" aria-label="Buka Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>
    `;

    // Toggle menu HP
    const toggleBtn = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggleBtn.classList.toggle("open", isOpen);
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  // --- RENDER FOOTER ---
  const footerTarget = document.getElementById("site-footer");
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="footer">
        <div class="container footer-container">
          <div class="footer-brand">
            <img src="${SITE_CONFIG.logoSrc}" alt="${SITE_CONFIG.logoAlt}" class="brand-logo-img footer-logo">
          </div>
          <p class="footer-copy">${SITE_CONFIG.footerText}</p>
        </div>
      </footer>
    `;
  }

  // --- LOGIKA TOMBOL & BANNER MELAYANG INSTALL PWA ---
  let deferredPrompt;
  const installBtn = document.getElementById("pwa-install-btn");

  // Buat elemen banner melayang otomatis di dalam <body>
  const banner = document.createElement("div");
  banner.id = "pwa-floating-banner";
  banner.className = "pwa-floating-banner";
  banner.innerHTML = `
    <div class="pwa-banner-info">
      <img src="${SITE_CONFIG.logoSrc}" alt="${SITE_CONFIG.logoAlt}" class="pwa-banner-icon">
      <div class="pwa-banner-text">
        <span class="pwa-banner-title">Install ${SITE_CONFIG.brandName}</span>
        <span class="pwa-banner-sub">Akses lebih cepat dari layar utama</span>
      </div>
    </div>
    <div class="pwa-banner-actions">
      <button type="button" id="pwa-banner-install" class="pwa-banner-btn">Install</button>
      <button type="button" id="pwa-banner-close" class="pwa-banner-close" aria-label="Tutup">&times;</button>
    </div>
  `;
  document.body.appendChild(banner);

  const bannerInstallBtn = document.getElementById("pwa-banner-install");
  const bannerCloseBtn = document.getElementById("pwa-banner-close");
  const DISMISS_KEY = "nova_pwa_banner_dismissed";

  const hideBanner = () => banner.classList.remove("show");

  // Cek apakah browser sudah dalam mode terinstall (standalone)
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Tampilkan tombol Install di navbar (jika ada)
    if (installBtn) {
      installBtn.hidden = false;
    }

    // Tampilkan banner melayang jika belum di-install & belum pernah ditutup
    if (!isStandalone && !localStorage.getItem(DISMISS_KEY)) {
      setTimeout(() => {
        banner.classList.add("show");
      }, 1500);
    }
  });

  const triggerInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (installBtn) installBtn.hidden = true;
    hideBanner();
  };

  if (installBtn) {
    installBtn.addEventListener("click", triggerInstall);
  }

  if (bannerInstallBtn) {
    bannerInstallBtn.addEventListener("click", triggerInstall);
  }

  if (bannerCloseBtn) {
    bannerCloseBtn.addEventListener("click", () => {
      hideBanner();
      localStorage.setItem(DISMISS_KEY, "true");
    });
  }

  // Sembunyikan otomatis setelah aplikasi berhasil di-install
  window.addEventListener("appinstalled", () => {
    hideBanner();
    if (installBtn) installBtn.hidden = true;
    localStorage.setItem(DISMISS_KEY, "true");
  });
});
