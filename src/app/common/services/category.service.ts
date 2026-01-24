import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private storageKey = 'categories';

  constructor() {
    // Inicializar localStorage si no existe
    const existing = localStorage.getItem(this.storageKey);
    if (!existing) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
  }

  // Obtener todas las categorías
  getAll(): Category[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  // Obtener categoría por id
  getById(id: number): Category | undefined {
    const categories = this.getAll();
    return categories.find(cat => cat.id === id);
  }

  // Crear nueva categoría
  create(category: Omit<Category, 'id'>): Category {
    const categories = this.getAll();
    const newCategory: Category = {
      ...category,
      id: Date.now() // usar timestamp como id simple
    };
    categories.push(newCategory);
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
    return newCategory;
  }

  // Actualizar categoría
  update(id: number, updatedCategory: Partial<Category>): Category | null {
    const categories = this.getAll();
    const index = categories.findIndex(cat => cat.id === id);
    if (index === -1) return null;

    categories[index] = { ...categories[index], ...updatedCategory };
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
    return categories[index];
  }

  // Eliminar categoría
  delete(id: number): boolean {
    let categories = this.getAll();
    const initialLength = categories.length;
    categories = categories.filter(cat => cat.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
    return categories.length < initialLength;
  }

  // Limpiar todas las categorías (opcional)
  clear() {
    localStorage.removeItem(this.storageKey);
  }
}
