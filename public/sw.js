// CodeRecall Service Worker — Full Offline Support
// Strategies:
//   /_next/static/*  → Cache-First (immutable content-hashed assets)
//   navigation       → Network-First, fallback to cached shell
//   /api/problems GET → Stale-While-Revalidate (serve cache offline)
//   /api/*/review POST → Synthetic success offline (SM-2 already saved to localStorage)
//   everything else  → Network-First, cache fallback

const CACHE_VERSION = 'v4';
const STATIC_CACHE = `coderecall-static-${CACHE_VERSION}`;
const PAGES_CACHE = `coderecall-pages-${CACHE_VERSION}`;
const API_CACHE = `coderecall-api-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  '/',
  '/review',
  '/manifest.json?v=2',
  '/icon-192.png?v=2',
  '/icon-512.png?v=2',
  '/apple-touch-icon.png?v=2',
  '/favicon.png?v=2',
];

// ─── Install: precache known shell URLs ───────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES_CACHE).then((cache) => {
      // addAll will fail if any URL fails; use individual adds so icons etc. don't block
      return Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn(`[SW] Precache failed for ${url}:`, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// ─── Activate: clean up old caches ────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  const validCaches = new Set([STATIC_CACHE, PAGES_CACHE, API_CACHE]);
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => !validCaches.has(name))
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
function isStaticAsset(url) {
  return (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/static/') ||
    /\.(woff2?|ttf|eot|otf|ico|png|jpg|jpeg|svg|webp|gif)$/.test(url.pathname)
  );
}

function isNavigationRequest(request) {
  return (
    request.mode === 'navigate' ||
    (request.method === 'GET' &&
      request.headers.get('accept') &&
      request.headers.get('accept').includes('text/html'))
  );
}

function isApiProblemsGet(url, method) {
  return method === 'GET' && url.pathname === '/api/problems';
}

function isReviewPost(url, method) {
  return method === 'POST' && /\/api\/problems\/[^/]+\/review/.test(url.pathname);
}

// ─── Fetch Handler ────────────────────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const method = event.request.method;

  // Skip non-GET that aren't our handled POSTs
  if (method !== 'GET' && !isReviewPost(url, method)) return;

  // ── 1. Cache-First: Next.js static assets (immutable, content-hashed) ──────
  if (isStaticAsset(url)) {
    event.respondWith(cacheFirstStrategy(event.request, STATIC_CACHE));
    return;
  }

  // ── 2. SM-2 Review POST: synthetic success when offline ────────────────────
  if (isReviewPost(url, method)) {
    event.respondWith(reviewPostOfflineStrategy(event.request));
    return;
  }

  // ── 3. Stale-While-Revalidate: /api/problems GET ───────────────────────────
  if (isApiProblemsGet(url, method)) {
    event.respondWith(staleWhileRevalidate(event.request, API_CACHE));
    return;
  }

  // ── 4. Network-First: navigation requests (page shells) ────────────────────
  if (isNavigationRequest(event.request)) {
    event.respondWith(networkFirstNavigation(event.request));
    return;
  }

  // ── 5. Network-First with cache fallback: everything else ──────────────────
  event.respondWith(networkFirstWithCache(event.request, PAGES_CACHE));
});

// ─── Strategy: Cache-First ────────────────────────────────────────────────────
async function cacheFirstStrategy(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.status === 200) {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    // Nothing in cache and network failed — nothing we can do for static assets
    return new Response('Offline — asset not cached', { status: 503 });
  }
}

// ─── Strategy: Stale-While-Revalidate ────────────────────────────────────────
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  // Fire network request in background regardless
  const networkFetch = fetch(request)
    .then((networkResponse) => {
      if (networkResponse && networkResponse.status === 200) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  // Return cached immediately if available, otherwise wait for network
  return cached || networkFetch || new Response(
    JSON.stringify({ success: false, data: [], error: 'Offline' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

// ─── Strategy: Network-First for navigation ───────────────────────────────────
async function networkFirstNavigation(request) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.status === 200) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    // Try exact match first, then fall back to '/' shell
    const cached = await cache.match(request) || await cache.match('/');
    if (cached) return cached;
    return new Response(
      '<html><body><h2>You are offline. Please reconnect and try again.</h2></body></html>',
      { status: 200, headers: { 'Content-Type': 'text/html' } }
    );
  }
}

// ─── Strategy: Network-First with cache fallback ─────────────────────────────
async function networkFirstWithCache(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.status === 200) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    return new Response('Offline', { status: 503 });
  }
}

// ─── Strategy: Review POST — synthetic offline success ────────────────────────
// The review page already calls problemStore.updateSM2() in the catch block,
// so SM-2 state is persisted to localStorage. We just need to return a 200
// so the UI doesn't show an error when offline.
async function reviewPostOfflineStrategy(request) {
  try {
    // Try network first
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch {
    // Offline: return synthetic success — SM-2 was already saved to localStorage
    return new Response(
      JSON.stringify({
        success: true,
        offline: true,
        message: 'Review saved locally. Will sync when reconnected.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
