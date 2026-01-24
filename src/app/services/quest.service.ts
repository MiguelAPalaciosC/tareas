import { Injectable } from '@angular/core';
import { Quest } from '../common/models/quest.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuestService {
  private readonly STORAGE_KEY = 'app_quests';
  private quest$ = new BehaviorSubject<Quest[]>([]);

  constructor() {
    this.loadQuests();
  }

  // Observable para suscribirse a cambios en las quests
  getQuests(): Observable<Quest[]> {
    return this.quest$.asObservable();
  }

  // Obtener todas las quests (síncrono)
  getAllQuests(): Quest[] {
    return this.quest$.value;
  }

  // Obtener una quest por ID
  getQuestById(id: string): Quest | undefined {
    return this.quest$.value.find(quest => quest.id === id);
  }

  // Crear una nueva quest
  createQuest(questData: Omit<Quest, 'id' | 'createdAt'>): Quest {
    const newQuest: Quest = {
      ...questData,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };

    const currentQuests = this.quest$.value;
    this.quest$.next([...currentQuests, newQuest]);
    this.saveToStorage();
    
    return newQuest;
  }

  // Actualizar una quest existente
  updateQuest(id: string, updates: Partial<Quest>): Quest | null {
    const currentQuests = this.quest$.value;
    const index = currentQuests.findIndex(quest => quest.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedQuest = {
      ...currentQuests[index],
      ...updates,
      updatedAt: new Date()
    };

    const updatedQuests = [...currentQuests];
    updatedQuests[index] = updatedQuest;
    
    this.quest$.next(updatedQuests);
    this.saveToStorage();
    
    return updatedQuest;
  }

  // Eliminar una quest
  deleteQuest(id: string): boolean {
    const currentQuests = this.quest$.value;
    const filteredQuests = currentQuests.filter(quest => quest.id !== id);
    
    if (filteredQuests.length === currentQuests.length) {
      return false; // No se encontró la quest
    }

    this.quest$.next(filteredQuests);
    this.saveToStorage();
    return true;
  }

  // Cambiar el estado de una quest
  updateQuestStatus(id: string, status: Quest['status']): Quest | null {
    return this.updateQuest(id, { status });
  }

  // Marcar quest como completada
  completeQuest(id: string): Quest | null {
    const quest = this.getQuestById(id);
    if (!quest) return null;

    return this.updateQuest(id, { 
      status: 'completed',
      completed: true,
      completedAt: new Date()
    });
  }

  // Obtener quests por categoría
  getQuestsByCategory(category: string): Quest[] {
    return this.quest$.value.filter(quest => quest.category === category);
  }

  // Obtener quests por estado
  getQuestsByStatus(status: Quest['status']): Quest[] {
    return this.quest$.value.filter(quest => quest.status === status);
  }

  // Obtener quests por dificultad
  getQuestsByDifficulty(difficulty: number): Quest[] {
    return this.quest$.value.filter(quest => quest.difficulty === difficulty);
  }

  // Buscar quests por título o descripción
  searchQuests(query: string): Quest[] {
    const lowerQuery = query.toLowerCase();
    return this.quest$.value.filter(quest => 
      quest.title.toLowerCase().includes(lowerQuery) ||
      quest.description.toLowerCase().includes(lowerQuery)
    );
  }

  // Obtener estadísticas
  getQuestStats() {
    const quests = this.quest$.value;
    return {
      total: quests.length,
      completed: quests.filter(q => q.status === 'completed').length,
      pending: quests.filter(q => q.status === 'pending').length,
      inProgress: quests.filter(q => q.status === 'in-progress').length,
      totalXP: quests.reduce((sum, q) => sum + (q.xpReward || 0), 0),
      completedXP: quests.filter(q => q.status === 'completed').reduce((sum, q) => sum + (q.xpReward || 0), 0)
    };
  }

  // Generar ID único
  private generateId(): number {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // Guardar en localStorage
  private saveToStorage(): void {
    try {
      const quests = this.quest$.value;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(quests));
    } catch (error) {
      console.error('Error al guardar quests en localStorage:', error);
    }
  }

  // Cargar desde localStorage
  private loadQuests(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const quests = JSON.parse(stored);
        // Convertir fechas de string a Date
        const parsedQuests = quests.map((quest: any) => ({
          ...quest,
          createdAt: new Date(quest.createdAt),
          updatedAt: quest.updatedAt ? new Date(quest.updatedAt) : undefined,
          completedAt: quest.completedAt ? new Date(quest.completedAt) : undefined
        }));
        this.quest$.next(parsedQuests);
      }
    } catch (error) {
      console.error('Error al cargar quests desde localStorage:', error);
      this.quest$.next([]);
    }
  }

  // Limpiar todas las quests (para desarrollo)
  clearAllQuests(): void {
    this.quest$.next([]);
    this.saveToStorage();
  }

  // Importar quests desde array
  importQuests(quests: Quest[]): void {
    this.quest$.next(quests);
    this.saveToStorage();
  }
}