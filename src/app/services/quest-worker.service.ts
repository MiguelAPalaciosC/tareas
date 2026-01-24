import { Injectable } from '@angular/core';
import { Observable, Subject, fromEvent, takeUntil } from 'rxjs';
import { WorkerPolyfill } from '../utils/browser-polyfills';

export interface WorkerMessage {
  type: string;
  data?: any;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class QuestWorkerService {
  private worker: Worker | null = null;
  private destroy$ = new Subject<void>();

  constructor() {
    this.initializeWorker();
  }

  private initializeWorker(): void {
    try {
      // Intentar crear worker desde archivo externo
      if (WorkerPolyfill.isWorkerSupported()) {
        this.worker = new Worker('./assets/workers/quest-processor.js', {
          type: 'module'
        });
      } else {
        console.warn('Web Workers not supported, using fallback');
        this.worker = null;
        return;
      }

      // Escuchar mensajes del worker
      fromEvent<MessageEvent>(this.worker, 'message')
        .pipe(takeUntil(this.destroy$))
        .subscribe(event => {
          this.handleWorkerMessage(event.data);
        });

      // Manejar errores del worker
      fromEvent<ErrorEvent>(this.worker, 'error')
        .pipe(takeUntil(this.destroy$))
        .subscribe(error => {
          console.error('Worker error:', error);
        });

      console.log('Quest Worker initialized successfully');
    } catch (error) {
      console.error('Failed to initialize worker:', error);
      this.worker = null;
    }
  }

  /**
   * Procesa quests usando el worker para no bloquear el main thread
   * @param quests Array de quests a procesar
   * @returns Observable con el progreso y resultado
   */
  processQuests(quests: any[]): Observable<WorkerMessage> {
    return new Observable<WorkerMessage>(observer => {
      if (!this.worker) {
        // Fallback a procesamiento síncrono si worker no disponible
        try {
          const processed = this.processQuestsSync(quests);
          observer.next({ type: 'QUESTS_PROCESSED', data: processed });
          observer.complete();
        } catch (error) {
          let message = 'An error occurred';
          if (error instanceof Error) {
            message = error.message;
          }
          console.error(message);
        }
        return;
      }

      // Manejar respuestas del worker
      const handleMessage = (event: MessageEvent) => {
        const message: WorkerMessage = event.data;

        switch (message.type) {
          case 'QUESTS_PROCESSED':
            observer.next(message);
            observer.complete();
            break;
          case 'PROGRESS':
            observer.next(message);
            break;
          case 'ERROR':
            observer.error(message);
            break;
        }
      };

      // Escuchar temporalmente
      this.worker.addEventListener('message', handleMessage);

      // Enviar datos al worker
      this.worker.postMessage({
        type: 'PROCESS_QUESTS',
        data: { quests }
      });

      // Cleanup
      return () => {
        if (this.worker) {
          this.worker.removeEventListener('message', handleMessage);
        }
      };
    });
  }

  /**
   * Fallback síncrono para procesamiento cuando worker no disponible
   */
  private processQuestsSync(quests: any[]): any[] {
    const memo = new Map();

    const getDifficultyArrayMemo = (difficulty: number) => {
      if (memo.has(difficulty)) {
        return memo.get(difficulty);
      }

      const result = [
        difficulty >= 1,
        difficulty >= 2,
        difficulty >= 3
      ];

      memo.set(difficulty, result);
      return result;
    };

    return quests.map(quest => ({
      ...quest,
      difficultyArray: getDifficultyArrayMemo(quest.difficulty),
      glowClass: `glow-${quest.colorClass.split('-')[1]}`,
      iconBgClass: `${quest.colorClass}-bg`,
      progressClass: `${quest.colorClass}-progress`,
      textClass: `${quest.colorClass}-text`
    }));
  }

  /**
   * Limpia el cache del worker
   */
  clearCache(): void {
    if (this.worker) {
      this.worker.postMessage({ type: 'CLEAR_CACHE' });
    }
  }

  /**
   * Termina el worker
   */
  terminate(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Verifica si el worker está disponible
   */
  isWorkerAvailable(): boolean {
    return this.worker !== null && typeof Worker !== 'undefined';
  }

  /**
   * Reinicia el worker si falla
   */
  restartWorker(): void {
    this.terminate();
    setTimeout(() => {
      this.initializeWorker();
    }, 1000);
  }

  private handleWorkerMessage(message: WorkerMessage): void {
    // Manejar mensajes generales del worker
    switch (message.type) {
      case 'ERROR':
        console.error('Worker error:', message.error);
        break;
      case 'CACHE_CLEARED':
        console.log('Worker cache cleared');
        break;
    }
  }
}