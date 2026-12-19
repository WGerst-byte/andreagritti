/* ==========================================================================
   Andrea Gritti – Service Worker
   Cache-First für App-Shell, Seiten und Assets; offline lesbar.
   Bei jeder Änderung an einer precachten Datei CACHE_VERSION erhöhen!
   ========================================================================== */
"use strict";

const CACHE_PREFIX = "andrea-gritti-";
const CACHE_VERSION = "2026-12-19.5";
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const SCOPE = new URL("./", self.location.href);
const SHELL_URL = new URL("index.html", SCOPE).href;

/* Alle Pfade sind relativ zum Ablageort des Service Workers (Site-Root).
   Die Liste enthält ausschließlich lokale Dateien; externe Quellenlinks
   werden bewusst nicht abgefangen oder gecacht. */
const PRECACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./assets/images/gritti-tizian-640.webp",
  "./assets/images/gritti-tizian-900.webp",
  "./assets/images/gritti-tizian-640.jpg",
  "./assets/images/gritti-tizian-900.jpg",
  "./assets/fonts/cormorant-garamond.woff2",
  "./assets/fonts/cormorant-garamond-italic.woff2",
  "./assets/fonts/lora.woff2",
  "./assets/fonts/lora-italic.woff2",
  "./assets/fonts/source-sans-3.woff2",
  "./assets/fonts/OFL-Cormorant-Garamond.txt",
  "./assets/fonts/OFL-Lora.txt",
  "./assets/fonts/OFL-Source-Sans-3.txt"
];

/* --------------------------------------------------------------------------
   Installation: App-Shell vollständig vorladen.
   Kein automatisches skipWaiting: Updates werden erst nach Bestätigung aktiv.
   -------------------------------------------------------------------------- */
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = PRECACHE.map((path) => new Request(new URL(path, SCOPE).href, { cache: "reload" }));
    await cache.addAll(requests);
  })());
});

/* --------------------------------------------------------------------------
   Aktivierung: nur eigene, veraltete Caches entfernen; andere Apps auf
   derselben Origin (z. B. andere GitHub-Pages-Projekte) bleiben unberührt.
   -------------------------------------------------------------------------- */
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/* --------------------------------------------------------------------------
   Fetch: Cache-First für eigene GET-Anfragen im Scope.
   - Navigationen der App-Shell werden auf index.html kanonisiert.
   - Unbekannte tiefe Pfade erhalten niemals die Shell mit falschen relativen
     Asset-Pfaden; offline erscheint eine eigenständige Hinweisseite.
   - Assets werden nur bei erfolgreicher, nicht umgeleiteter Antwort gecacht.
   -------------------------------------------------------------------------- */
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;

  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request, url));
  } else {
    event.respondWith(handleAsset(request));
  }
});

async function handleNavigation(request, url) {
  const scopePath = SCOPE.pathname;
  const shellPath = new URL(SHELL_URL).pathname;
  const isShell = url.pathname === scopePath || url.pathname === shellPath;

  if (isShell) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(SHELL_URL);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok && response.status === 200 && response.type === "basic" && !response.redirected) {
        await cache.put(SHELL_URL, response.clone());
      }
      return response;
    } catch (error) {
      return offlinePage();
    }
  }

  try {
    return await fetch(request);
  } catch (error) {
    return offlinePage();
  }
}

async function handleAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  const canonical = new URL(request.url);
  canonical.search = "";

  let cached = await cache.match(canonical.href);
  if (!cached) cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (
      response &&
      response.ok &&
      response.status === 200 &&
      response.type === "basic" &&
      !response.redirected
    ) {
      await cache.put(canonical.href, response.clone());
    }
    return response;
  } catch (error) {
    return new Response("Diese Ressource ist offline nicht verfügbar.", {
      status: 503,
      statusText: "Offline",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

function offlinePage() {
  const target = SCOPE.href.replace(/"/g, "&quot;");
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offline – Andrea Gritti</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem; background: #F3EBDD; color: #2B221D; font-family: Georgia, "Times New Roman", serif; }
  main { max-width: 34rem; padding: 2.2rem; border: 1px solid rgba(72, 46, 27, .28); border-top: 4px solid #7A1C1C; border-radius: 4px 22px 4px 22px; background: #FBF7EE; }
  .eyebrow { margin: 0 0 .8rem; font: 600 .7rem/1.5 "Segoe UI", sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #7A1C1C; }
  h1 { margin: 0 0 1rem; font-size: clamp(2.1rem, 6vw, 3rem); line-height: 1; font-weight: 600; }
  p { margin: 0 0 1.4rem; font-size: 1rem; line-height: 1.7; color: #554638; }
  a { display: inline-block; padding: .8rem 1.2rem; border-radius: 999px; background: #7A1C1C; color: #FFF7E8; font: 600 .9rem/1.3 "Segoe UI", sans-serif; text-decoration: none; }
  a:focus-visible { outline: 3px solid #7A1C1C; outline-offset: 4px; }
</style>
</head>
<body>
<main>
  <p class="eyebrow">Andrea Gritti · Offline</p>
  <h1>Diese Seite ist gerade nicht im Cache.</h1>
  <p>Die Biografie ist offline verfügbar, sobald die App einmal online geöffnet und vollständig geladen wurde. Öffne in diesem Fall die Startseite des Dossiers.</p>
  <a href="${target}">Zur Startseite</a>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });
}
