import { Injectable } from '@angular/core';
import { Observable, from, of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { IndexedDBPolyfill } from '../utils/browser-polyfills';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl?: number;
}

interface OfflineAction {
  id: string;
  url: string;
  method: string;
  headers?: Record<string, string>;
  body?: string;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class QuestCacheService {
  private dbName = 'QuestAppDB';
  private dbVersion = 1;
  private db: IDBDatabase | null = null;

  constructor() {
    if (IndexedDBPolyfill.isIndexedDBSupported()) {
      this.initializeDB();
    } else {
      console.warn('IndexedDB not supported, using localStorage fallback');
      this.initializeFallback();
    }
  }

  /**
   * Inicializa la base de datos IndexedDB
   */
  private initializeDB(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        console.warn('IndexedDB not supported');
        resolve();
        return;
      }

      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onerror = () => {
        console.error('Failed to open database');
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('IndexedDB initialized successfully');
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Store para quests cache
        if (!db.objectStoreNames.contains('quests')) {
          const questsStore = db.createObjectStore('quests', { keyPath: 'id' });
          questsStore.createIndex('timestamp', 'timestamp', { unique: false });
          questsStore.createIndex('category', 'category', { unique: false });
        }

        // Store para user data
        if (!db.objectStoreNames.contains('user')) {
          db.createObjectStore('user', { keyPath: 'id' });
        }

        // Store para acciones offline
        if (!db.objectStoreNames.contains('offlineActions')) {
          const actionsStore = db.createObjectStore('offlineActions', { keyPath: 'id' });
          actionsStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Store para cache de imágenes
        if (!db.objectStoreNames.contains('imageCache')) {
          db.createObjectStore('imageCache', { keyPath: 'url' });
        }

        console.log('Database schema created');
      };
    });
  }

  /**
   * Guarda quests en IndexedDB con TTL
   * @param quests Array de quests a guardar
   * @param ttl Time to live en milisegundos (default: 1 hora)
   */
  saveQuests(quests: any[], ttl: number = 3600000): Observable<void> {
    if (!window.indexedDB) {
      console.warn('IndexedDB not available, using localStorage fallback');
      return this.saveQuestsToStorage(quests, ttl);
    }

    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['quests'], 'readwrite');
        const store = transaction.objectStore('quests');
        const timestamp = Date.now();

        const promises = quests.map(quest => {
          // Crear objeto con id en el nivel raíz para keyPath inline
          const questEntry = {
            id: quest.id, // Key para el store
            data: quest,  // Datos originales
            timestamp,
            ttl
          };
          
          // Debug: Log lo que estamos guardando
          console.log('Saving quest to IndexedDB:', {
            id: questEntry.id,
            hasData: !!questEntry.data,
            timestamp: questEntry.timestamp
          });
          
          return this.putStoreItem(store, quest.id, questEntry);
        });

        return from(Promise.all(promises));
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error saving quests:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Obtiene quests desde cache (vencidas o no)
   * @param includeExpired Si es false, solo devuelve cache válida
   */
  getQuests(includeExpired: boolean = false): Observable<any[]> {
    if (!window.indexedDB) {
      console.warn('IndexedDB not available, using localStorage fallback');
      return this.getQuestsFromStorage();
    }

    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['quests'], 'readonly');
        const store = transaction.objectStore('quests');
        const request = store.getAll();

        return new Promise<any[]>((resolve, reject) => {
          request.onsuccess = () => {
            const entries = request.result as any[];
            const now = Date.now();
            
            const validQuests = entries.filter(entry => {
              if (includeExpired) return true;
              
              if (!entry.ttl) return true;
              return (now - entry.timestamp) < entry.ttl;
            }).map(entry => entry.data); // Extraer los datos del cache

            resolve(validQuests);
          };

          request.onerror = () => reject(request.error);
        });
      }),
      catchError(error => {
        console.error('Error getting quests from IndexedDB, trying localStorage:', error);
        return this.getQuestsFromStorage();
      })
    );
  }

  /**
   * Guarda datos del usuario
   */
  saveUserData(userData: any): Observable<void> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['user'], 'readwrite');
        const store = transaction.objectStore('user');
        
        const entry: CacheEntry<any> = {
          data: userData,
          timestamp: Date.now(),
          ttl: 300000 // 5 minutos
        };

        return from(this.putStoreItem(store, 'main', entry));
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error saving user data:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Obtiene datos del usuario
   */
  getUserData(): Observable<any | null> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['user'], 'readonly');
        const store = transaction.objectStore('user');
        const request = store.get('main');

        return new Promise<any>((resolve, reject) => {
          request.onsuccess = () => {
            const entry = request.result as CacheEntry<any>;
            if (!entry) {
              resolve(null);
              return;
            }

            const now = Date.now();
            if (entry.ttl && (now - entry.timestamp) > entry.ttl) {
              resolve(null); // Cache expirado
            } else {
              resolve(entry.data);
            }
          };

          request.onerror = () => reject(request.error);
        });
      }),
      catchError(error => {
        console.error('Error getting user data:', error);
        return of(null);
      })
    );
  }

  /**
   * Guarda acción para sincronización offline
   */
  saveOfflineAction(action: OfflineAction): Observable<void> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['offlineActions'], 'readwrite');
        const store = transaction.objectStore('offlineActions');
        return from(this.putStoreItem(store, action.id, action));
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error saving offline action:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Obtiene acciones pendientes para sincronizar
   */
  getOfflineActions(): Observable<OfflineAction[]> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const transaction = db.transaction(['offlineActions'], 'readonly');
        const store = transaction.objectStore('offlineActions');
        const request = store.getAll();

        return new Promise<OfflineAction[]>((resolve, reject) => {
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
      }),
      catchError(error => {
        console.error('Error getting offline actions:', error);
        return of([]);
      })
    );
  }

  /**
   * Elimina acción sincronizada
   */
  removeOfflineAction(id: string): Observable<void> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        return new Promise<void>((resolve, reject) => {
          const transaction = db.transaction(['offlineActions'], 'readwrite');
          const store = transaction.objectStore('offlineActions');
          const request = store.delete(id);
          
          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
        });
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error removing offline action:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Limpia cache expirada
   */
  cleanExpiredCache(): Observable<void> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const stores = ['quests', 'user'];
        const now = Date.now();
        const promises: Promise<void>[] = [];

        stores.forEach(storeName => {
          const promise = new Promise<void>((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.openCursor();

            request.onsuccess = (event) => {
              const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
              if (cursor) {
                const entry = cursor.value as CacheEntry<any>;
                if (entry.ttl && (now - entry.timestamp) > entry.ttl) {
                  cursor.delete();
                }
                cursor.continue();
              } else {
                resolve();
              }
            };

            request.onerror = () => reject(request.error);
          });
          promises.push(promise);
        });

        return from(Promise.all(promises));
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error cleaning cache:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Obtiene tamaño estimado de la base de datos
   */
  getDatabaseSize(): Observable<number> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const stores = ['quests', 'user', 'offlineActions'];

        const promises = stores.map(storeName => {
          return new Promise<number>((resolve) => {
            const transaction = db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();

            request.onsuccess = () => {
              try {
                const data = JSON.stringify(request.result);
                const size = new Blob([data]).size;
                resolve(size);
              } catch (error) {
                console.warn(`Error measuring size for ${storeName}:`, error);
                resolve(0);
              }
            };

            request.onerror = () => resolve(0);
          });
        });

        return from(Promise.all(promises));
      }),
      map(sizes => sizes.reduce((sum, size) => sum + size, 0))
    );
  }

  /**
   * Espera a que la base de datos esté disponible
   */
  private waitForDB(): Promise<IDBDatabase> {
    if (this.db) {
      return Promise.resolve(this.db);
    }
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (this.db) {
          clearInterval(checkInterval);
          resolve(this.db);
        }
      }, 100);
    });
  }

  /**
   * Inicializa fallback a localStorage
   */
  private initializeFallback(): void {
    // Implementación fallback para navegadores sin IndexedDB
    console.log('Using localStorage fallback for cache');
  }

  /**
   * Helper para guardar items en store
   */
  private putStoreItem(store: IDBObjectStore, key: any, value: any): Promise<void> {
    return new Promise((resolve, reject) => {
      let request;
      
      // Verificar si el store tiene keyPath
      const keyPath = store.keyPath;
      
      if (keyPath !== null) {
        // Store con keyPath - el objeto debe tener la propiedad key
        if (value[keyPath as string] !== undefined) {
          // No pasar key como segundo parámetro cuando hay keyPath
          request = store.put(value);
        } else {
          // Si no tiene la propiedad, asignarla
          value[keyPath as string] = key;
          request = store.put(value);
        }
      } else {
        // Store sin keyPath - pasar key como segundo parámetro
        request = store.put(value, key);
      }
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Cierra la conexión a la base de datos
   */
  close(): void {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }

  /**
   * Limpia completamente la base de datos (para debugging)
   */
  clearDatabase(): Observable<void> {
    return from(this.waitForDB()).pipe(
      switchMap(db => {
        const stores = ['quests', 'user', 'offlineActions', 'imageCache'];
        const promises = stores.map(storeName => {
          return new Promise<void>((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.clear();
            
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
          });
        });

        return from(Promise.all(promises));
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error clearing database:', error);
        return of(void 0);
      })
    );
  }

  /**
   * Recrea la base de datos desde cero
   */
  recreateDatabase(): Observable<void> {
    return new Observable<void>(observer => {
      // Cerrar conexión actual
      if (this.db) {
        this.db.close();
        this.db = null;
      }

      // Eliminar base de datos existente
      const deleteRequest = indexedDB.deleteDatabase(this.dbName);
      
      deleteRequest.onsuccess = () => {
        console.log('Database deleted, recreating...');
        // Inicializar nueva base de datos
        this.initializeDB().then(() => {
          observer.next();
          observer.complete();
        }).catch(error => {
          observer.error(error);
        });
      };

      deleteRequest.onerror = () => {
        observer.error(deleteRequest.error);
      };
    });
  }

  /**
   * Fallback a localStorage para cuando IndexedDB falla
   */
  private saveQuestsToStorage(quests: any[], ttl: number = 3600000): Observable<void> {
    return new Observable<void>(observer => {
      try {
        const questEntry = {
          quests,
          timestamp: Date.now(),
          ttl
        };
        
        localStorage.setItem('questCache', JSON.stringify(questEntry));
        console.log('Saved quests to localStorage fallback');
        observer.next();
        observer.complete();
      } catch (error) {
        console.error('localStorage fallback failed:', error);
        observer.error(error);
      }
    });
  }

  /**
   * Obtiene quests desde localStorage fallback
   */
  getQuestsFromStorage(): Observable<any[]> {
    return new Observable<any[]>(observer => {
      try {
        const cached = localStorage.getItem('questCache');
        if (!cached) {
          observer.next([]);
          observer.complete();
          return;
        }

        const questEntry = JSON.parse(cached);
        const now = Date.now();
        
        if (questEntry.ttl && (now - questEntry.timestamp) > questEntry.ttl) {
          localStorage.removeItem('questCache');
          observer.next([]);
        } else {
          observer.next(questEntry.quests || []);
        }
        observer.complete();
      } catch (error) {
        console.error('localStorage read failed:', error);
        observer.next([]);
        observer.complete();
      }
    });
  }
}