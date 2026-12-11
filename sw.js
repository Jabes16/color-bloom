const CACHE = 'pipkin-patch-v38'
const SHELL = [
  './',
  './?v=40',
  './index.html',
  './index.html?v=40',
  './privacy.html',
  './credits.html',
  './manifest.json',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './fonts/fredoka.woff2',
  './audio/tap.ogg',
  './audio/tap.m4a',
  './audio/pick.ogg',
  './audio/pick.m4a',
  './audio/drop.ogg',
  './audio/drop.m4a',
  './audio/bloom.ogg',
  './audio/bloom.m4a',
  './audio/win.ogg',
  './audio/win.m4a',
  './audio/sting.ogg',
  './audio/sting.m4a',
  './audio/cheer.ogg',
  './audio/cheer.m4a',
  './audio/menu.ogg',
]

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(function (cache) {
        return Promise.all(
          SHELL.map(function (url) {
            return cache.add(url).catch(function () {
              return null
            })
          }),
        )
      })
      .then(function () {
        return self.skipWaiting()
      }),
  )
})

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key !== CACHE
            })
            .map(function (key) {
              return caches.delete(key)
            }),
        )
      })
      .then(function () {
        return self.clients.claim()
      }),
  )
})

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})

function offline() {
  return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })
}

function isDocument(request) {
  if (request.mode === 'navigate' || request.destination === 'document') return true
  var path = new URL(request.url).pathname
  return path.endsWith('/') || path.endsWith('.html')
}

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return
  if (isDocument(event.request)) {
    event.respondWith(
      fetch(event.request)
        .then(function (response) {
          if (response.ok) {
            var copy = response.clone()
            caches.open(CACHE).then(function (cache) {
              cache.put(event.request, copy)
            })
          }
          return response
        })
        .catch(function () {
          return caches.match(event.request).then(function (cached) {
            return cached || caches.match('./index.html') || offline()
          })
        }),
    )
    return
  }
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached
      return fetch(event.request)
        .then(function (response) {
          if (response.ok) {
            var copy = response.clone()
            caches.open(CACHE).then(function (cache) {
              cache.put(event.request, copy)
            })
          }
          return response
        })
        .catch(function () {
          if (event.request.mode !== 'navigate') {
            return new Response('', { status: 404 })
          }
          return caches.match('./index.html').then(function (page) {
            return page || offline()
          })
        })
    }),
  )
})
