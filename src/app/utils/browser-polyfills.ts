// Polyfill para Web Workers y Service Workers
export class WorkerPolyfill {
  static isWorkerSupported(): boolean {
    return typeof Worker !== 'undefined' && typeof Blob !== 'undefined';
  }

  static createWorker(scriptContent: string): Worker | null {
    if (!this.isWorkerSupported()) {
      console.warn('Web Workers not supported in this environment');
      return null;
    }

    try {
      const blob = new Blob([scriptContent], { type: 'application/javascript' });
      const workerUrl = URL.createObjectURL(blob);
      return new Worker(workerUrl);
    } catch (error) {
      console.error('Failed to create worker:', error);
      return null;
    }
  }

  static async loadWorkerFromUrl(url: string): Promise<Worker | null> {
    try {
      const response = await fetch(url);
      const scriptContent = await response.text();
      return this.createWorker(scriptContent);
    } catch (error) {
      console.error('Failed to load worker script:', error);
      return null;
    }
  }
}

// Polyfill para Service Worker
export class ServiceWorkerPolyfill {
  static isServiceWorkerSupported(): boolean {
    return 'serviceWorker' in navigator;
  }

  static async registerServiceWorker(scriptUrl: string, scope: string = '/'): Promise<ServiceWorkerRegistration | null> {
    if (!this.isServiceWorkerSupported()) {
      console.warn('Service Workers not supported in this environment');
      return null;
    }

    try {
      return await navigator.serviceWorker.register(scriptUrl, { scope });
    } catch (error) {
      console.error('Service Worker registration failed:', error);
      return null;
    }
  }
}

// Polyfill para IndexedDB con fallback
export class IndexedDBPolyfill {
  static isIndexedDBSupported(): boolean {
    return 'indexedDB' in window;
  }

  static getFallbackStorage(): any {
    // Fallback a localStorage si IndexedDB no está disponible
    return {
      async getItem(key: string): Promise<any> {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
      },
      
      async setItem(key: string, value: any): Promise<void> {
        localStorage.setItem(key, JSON.stringify(value));
      },
      
      async removeItem(key: string): Promise<void> {
        localStorage.removeItem(key);
      },
      
      async clear(): Promise<void> {
        localStorage.clear();
      },
      
      async keys(): Promise<string[]> {
        return Object.keys(localStorage);
      }
    };
  }
}

// Detectar capabilities del navegador
export class BrowserCapabilities {
  static readonly hasWebWorkers = WorkerPolyfill.isWorkerSupported();
  static readonly hasServiceWorker = ServiceWorkerPolyfill.isServiceWorkerSupported();
  static readonly hasIndexedDB = IndexedDBPolyfill.isIndexedDBSupported();
  static readonly hasIntersectionObserver = 'IntersectionObserver' in window;
  static readonly hasRequestIdleCallback = 'requestIdleCallback' in window;
  static readonly hasNotification = 'Notification' in window;

  static reportCapabilities(): void {
    console.group('Browser Capabilities');
    console.log('Web Workers:', this.hasWebWorkers);
    console.log('Service Worker:', this.hasServiceWorker);
    console.log('IndexedDB:', this.hasIndexedDB);
    console.log('Intersection Observer:', this.hasIntersectionObserver);
    console.log('Request Idle Callback:', this.hasRequestIdleCallback);
    console.log('Notifications:', this.hasNotification);
    console.groupEnd();
  }
}

// Auto-reportar capabilities al cargar
BrowserCapabilities.reportCapabilities();