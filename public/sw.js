// Service Worker para cache inteligente de quests y assets

const CACHE_NAME = 'quest-app-v1';
const STATIC_CACHE = 'static-v1';
const API_CACHE = 'api-v1';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  // Agrega aquí los assets críticos
];

const API_ENDPOINTS = [
  '/api/quests',
  '/api/user/profile'
];

// Estrategia: Cache First para assets estáticos
async function handleStaticRequest(request) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.log('Static request failed:', error);
    return new Response('Offline - No cached version available', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Estrategia: Stale While Revalidate para APIs
async function handleApiRequest(request) {
  const cache = await caches.open(API_CACHE);
  const cachedResponse = await cache.match(request);

  const fetchPromise = fetch(request)
    .then(networkResponse => {
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => cachedResponse);

  return cachedResponse || fetchPromise;
}

// Network First con fallback a cache para datos críticos
async function handleCriticalApiRequest(request) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(API_CACHE);
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
  } catch (error) {
    console.log('Network failed, trying cache:', error);
  }

  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  return new Response('Offline - No cached data available', {
    status: 503,
    statusText: 'Service Unavailable'
  });
}

// Background sync para datos offline
async function handleBackgroundSync(event) {
  if (event.tag === 'quests-sync') {
    event.waitUntil(
      // Sincronizar datos pendientes cuando vuelva la conexión
      syncOfflineData()
    );
  }
}

async function syncOfflineData() {
  const offlineActions = await getOfflineActions();
  
  for (const action of offlineActions) {
    try {
      await fetch(action.url, {
        method: action.method,
        headers: action.headers,
        body: action.body
      });
      
      await removeOfflineAction(action.id);
    } catch (error) {
      console.log('Sync failed for action:', action.id, error);
    }
  }
}

async function getOfflineActions() {
  // Implementar lógica para obtener acciones pendientes desde IndexedDB
  return [];
}

async function removeOfflineAction(id) {
  // Implementar lógica para remover acción sincronizada
}

// Event Listeners
self.addEventListener('install', event => {
  console.log('SW: Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('SW: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('SW: Installation complete');
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', event => {
  console.log('SW: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== CACHE_NAME && 
                cacheName !== STATIC_CACHE && 
                cacheName !== API_CACHE) {
              console.log('SW: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('SW: Activation complete');
        return self.clients.claim();
      })
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  // Ignorar requests de extensiones del navegador
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return;
  }

  // Estrategias diferentes según el tipo de request
  if (STATIC_ASSETS.some(asset => event.request.url.includes(asset))) {
    event.respondWith(handleStaticRequest(event.request));
  } 
  else if (API_ENDPOINTS.some(endpoint => event.request.url.includes(endpoint))) {
    event.respondWith(handleApiRequest(event.request));
  }
  else if (event.request.url.includes('/api/critical/')) {
    event.respondWith(handleCriticalApiRequest(event.request));
  }
  else {
    // Para otros requests, usar Network First
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
  }
});

self.addEventListener('sync', handleBackgroundSync);

self.addEventListener('push', event => {
  if (event.data) {
    const data = event.data.json();
    console.log('Push received:', data);
    
    // Mostrar notificación o actualizar cache
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: '/icons/icon-192.png'
      })
    );
  }
});