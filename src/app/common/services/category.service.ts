import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private storageKey = 'categories';

  // Observable para notificar cambios
  private categoriesSubject = new BehaviorSubject<Category[]>(this.loadFromStorage());
  categories$ = this.categoriesSubject.asObservable();

  constructor() {
    // Inicializar localStorage si no existe
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
  }

  private loadFromStorage(): Category[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(categories: Category[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
    this.categoriesSubject.next(categories); // emitir cambios
  }

  // Obtener todas las categorías
  getAll(): Category[] {
    return this.categoriesSubject.value;
  }

  // Obtener categoría por id
  getById(id: string): Category | undefined {
    return this.getAll().find(cat => cat.id === id);
  }

  // Crear nueva categoría
  create(category: Omit<Category, 'id'>): Category {
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID()
    };
    const categories = [...this.getAll(), newCategory];
    this.saveToStorage(categories);
    return newCategory;
  }

  // Actualizar categoría
  update(id: string, updatedCategory: Partial<Category> | Category): Category | null {
    const categories = this.getAll().map(cat =>
      cat.id === id ? { ...cat, ...updatedCategory } : cat
    );
    const found = categories.find(cat => cat.id === id) || null;
    this.saveToStorage(categories);
    return found;
  }

  // Eliminar categoría
  delete(id: string): boolean {
    const categories = this.getAll().filter(cat => cat.id !== id);
    const deleted = categories.length < this.getAll().length;
    this.saveToStorage(categories);
    return deleted;
  }

  // Limpiar todas las categorías (opcional)
  clear() {
    localStorage.removeItem(this.storageKey);
    this.categoriesSubject.next([]);
  }
}
