/**
 * Service Worker — Offline-First PWA Support
 * Caches all local portfolio assets using relative paths so it works identically
 * on GitHub Pages (/Portfolio/), custom domains, and localhost.
 */
const CACHE_NAME = "shanjidul-portfolio-v3";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/data.js",
  "./js/sprites.js",
  "./js/main.js",
  "./assets/icon.svg",
  "./assets/avatar.jpg",
  "./assets/projects/ai-research-assistant.svg",
  "./assets/projects/sadie-bot.svg",
  "./assets/projects/the-glitch.svg",
  "./assets/projects/shadow-fight.jpg",
  "./assets/projects/modern-city-simulation.svg",
  "./assets/projects/game-united.svg",
  "./assets/projects/mobile-application.svg",
  "./assets/projects/mobile-uni-project.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Never cache POST/email submissions or non-GET requests
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Bypass third-party email endpoints
  if (
    url.hostname.includes("web3forms.com") ||
    url.hostname.includes("formsubmit.co")
  ) {
    return;
  }

  // Navigation requests: network-first, fall back to cached index.html offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Local assets: cache-first, then network & update cache
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
      )
    );
    return;
  }

  // External fonts/styles (e.g. Google Fonts): network with silent cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
