// Service Worker for offline support
const CACHE_NAME = 'exotic-creations-v1';
const STATIC_ASSETS = [
  '/',
  '/services',
  '/about',
  '/contact',
  '/offline',
  '/manifest.json',
];

const RUNTIME_CACHE = 'runtime-cache';

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - implement cache strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Skip non-GET requests
  if (request.method !== 'GET') return;
  
  // Skip external URLs
  if (!request.url.startsWith(self.location.origin)) return;

  // API requests - network first with fallback
  if (request.url.includes('/api/')) {
    event.respondWith(networkFirstWithFallback(request));
    return;
  }

  // Static assets - cache first
  if (isStaticAsset(request.url)) {
    event.respondWith(cacheFirstWithUpdate(request));
    return;
  }

  // Pages - network first with fallback to offline page
  event.respondWith(networkFirstWithOfflineFallback(request));
});

// Network first strategy for API calls
async function networkFirstWithFallback(request) {
  try {
    const response = await fetch(request);
    
    if (response.ok) {
      // Cache successful API responses
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // Try to get from cache
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline response for API calls
    return new Response(
      JSON.stringify({ 
        error: 'Network unavailable', 
        message: 'Please check your connection and try again.' 
      }), 
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

// Cache first strategy for static assets
async function cacheFirstWithUpdate(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    // Update cache in background
    fetchAndCache(request);
    return cachedResponse;
  }
  
  return fetchAndCache(request);
}

// Network first with offline fallback for pages
async function networkFirstWithOfflineFallback(request) {
  try {
    const response = await fetch(request);
    
    if (response.ok) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // Try cache first
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline page
    const offlineResponse = await caches.match('/offline');
    if (offlineResponse) {
      return offlineResponse;
    }
    
    // Fallback HTML
    return new Response(
      `<!DOCTYPE html>
       <html>
         <head>
           <title>Offline - Exotic Creations</title>
           <style>
             body { 
               font-family: system-ui, -apple-system, sans-serif; 
               text-align: center; 
               padding: 2rem;
               background: #1a1a1a;
               color: white;
             }
             .container { max-width: 500px; margin: 0 auto; }
             h1 { color: #D4AF37; }
           </style>
         </head>
         <body>
           <div class="container">
             <h1>You're Offline</h1>
             <p>Please check your internet connection and try again.</p>
             <button onclick="window.location.reload()">Retry</button>
           </div>
         </body>
       </html>`,
      { 
        headers: { 'Content-Type': 'text/html' } 
      }
    );
  }
}

// Helper functions
async function fetchAndCache(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, response.clone());
    return response;
  } catch (error) {
    throw error;
  }
}

function isStaticAsset(url) {
  return url.includes('/_next/static/') || 
         url.includes('/images/') ||
         url.endsWith('.css') ||
         url.endsWith('.js') ||
         url.endsWith('.png') ||
         url.endsWith('.jpg') ||
         url.endsWith('.jpeg') ||
         url.endsWith('.webp') ||
         url.endsWith('.svg');
}

// Background sync for form submissions
self.addEventListener('sync', (event) => {
  if (event.tag === 'contact-form') {
    event.waitUntil(syncContactForm());
  }
});

async function syncContactForm() {
  // Retrieve queued form data from IndexedDB
  const formData = await getQueuedFormData();
  
  for (const data of formData) {
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data.formData),
      });
      
      // Remove from queue on success
      await removeFromQueue(data.id);
    } catch (error) {
      console.error('Failed to sync form:', error);
    }
  }
}

// IndexedDB helpers (simplified)
async function getQueuedFormData() {
  // Implementation would use IndexedDB to store/retrieve queued data
  return [];
}

async function removeFromQueue(id) {
  // Implementation would remove item from IndexedDB
}