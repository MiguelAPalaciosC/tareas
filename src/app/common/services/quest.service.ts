import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { shareReplay, map } from 'rxjs/operators';
import { Quest } from '../models/quest.model';


@Injectable({
  providedIn: 'root'
})
export class QuestService {
  private cache = new Map<string, any>();
  private questsSubject = new BehaviorSubject<Quest[]>([]);

  constructor() { }

  // Optimización: Cache para evitar múltiples llamadas
  getQuests(page: number = 0, pageSize: number = 20, category?: string): Observable<Quest[]> {
    const cacheKey = `quests_${page}_${pageSize}_${category || 'all'}`;
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    // Simulación - reemplazar con llamada real a Firestore
    const questObservable = new Observable<Quest[]>(observer => {
      setTimeout(() => {
        const quests = this.mockQuestsQuery(page, pageSize, category);
        observer.next(quests);
        observer.complete();
      }, 300);
    }).pipe(
      shareReplay(1) // Cache el resultado para múltiples suscriptores
    );

    this.cache.set(cacheKey, questObservable);
    return questObservable;
  }

  // Optimización: Query optimizada con solo campos necesarios
  private mockQuestsQuery(page: number, pageSize: number, category?: string): Quest[] {
    // Aquí iría tu query de Firestore optimizada:
    // this.firestore.collection('quests', ref => 
    //   ref.select('id', 'title', 'category', 'description', 'icon', 'completed')
    //     .where('category', '==', category || null)
    //     .orderBy('createdAt', 'desc')
    //     .limit(pageSize)
    //     .offset(page * pageSize)
    // );
    
    return []; // Retornar datos reales aquí
  }

  // Optimización: Búsqueda local en vez de remota cuando sea posible
  searchQuests(query: string, cachedQuests: Quest[]): Quest[] {
    return cachedQuests.filter(quest => 
      quest.title.toLowerCase().includes(query.toLowerCase()) ||
      quest.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Limpiar cache cuando sea necesario
  clearCache() {
    this.cache.clear();
  }
}