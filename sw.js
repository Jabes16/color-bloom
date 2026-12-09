const CACHE = 'pipkin-patch-v30'
const FILES = [
  './',
  './?v=32',
  './index.html',
  './index.html?v=32',
  './audio/menu.ogg',
  './audio/meadow.ogg',
  './audio/greenhouse.ogg',
  './audio/orchard.ogg',
  './audio/moon.ogg',
  './audio/birds.ogg',
  './audio/sting.ogg',
  './audio/pick.ogg',
  './audio/drop.ogg',
  './audio/bloom.ogg',
  './audio/win.ogg',
  './audio/tap.ogg',
  './audio/cheer.ogg',
  './privacy.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            // Drops every previous cache, including color-bloom-v29 and color-bloom-v30.
            .filter((key) => key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting()
})

function offline(): Response {
  return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })
}

function isDocument(request: Request): boolean {
  if (request.mode === 'navigate' || request.destination === 'document') return true
  const path = new URL(request.url).pathname
  return path.endsWith('/') || path.endsWith('.html')
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  if (isDocument(event.request)) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(event.request, copy))
          }
          return response
        })
        .catch(async () => (await caches.match(event.request)) || (await caches.match('./index.html')) || offline()),
    )
    return
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached
      return fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(event.request, copy))
          }
          return response
        })
        .catch(async () => (await caches.match('./index.html')) || offline())
    }),
  )
})
