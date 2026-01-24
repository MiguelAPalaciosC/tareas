// Service Worker Registration para PWA capabilities

export class ServiceWorkerManager {
  private isServiceWorkerSupported = 'serviceWorker' in navigator;

  constructor() {
    this.initializeServiceWorker();
  }

  private async initializeServiceWorker(): Promise<void> {
    if (!this.isServiceWorkerSupported) {
      console.warn('Service Worker not supported');
      return;
    }

    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('Service Worker registered:', registration.scope);

      // Escuchar actualizaciones
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // Nuevo SW disponible, mostrar notificación al usuario
              this.showUpdateNotification();
            }
          });
        }
      });

      // Periodic sync (si es soportado)
      if ('periodicSync' in registration) {
        await this.registerPeriodicSync(registration);
      }

      // Background sync registration
      if ('sync' in registration) {
        await this.registerBackgroundSync(registration);
      }

    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }

  private async registerPeriodicSync(registration: ServiceWorkerRegistration): Promise<void> {
    try {
      await (registration as any).periodicSync.register('quests-sync', {
        minInterval: 24 * 60 * 60 * 1000 // Cada 24 horas
      });
      console.log('Periodic sync registered');
    } catch (error) {
      console.log('Periodic sync not supported or failed:', error);
    }
  }

  private async registerBackgroundSync(registration: ServiceWorkerRegistration): Promise<void> {
    try {
      await registration.sync.register('quests-sync');
      console.log('Background sync registered');
    } catch (error) {
      console.log('Background sync not supported or failed:', error);
    }
  }

  private showUpdateNotification(): void {
    // Implementar notificación de actualización
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Actualización disponible', {
        body: 'Recarga la aplicación para obtener la última versión',
        icon: '/icons/icon-192.png'
      });
    }
  }

  // Método para forzar actualización del SW
  public async forceUpdate(): Promise<void> {
    if (this.isServiceWorkerSupported) {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration) {
        await registration.update();
      }
    }
  }

  // Método para limpiar todos los caches
  public async clearAllCaches(): Promise<void> {
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      );
      console.log('All caches cleared');
    }
  }
}

// Auto-registrar service worker
new ServiceWorkerManager();