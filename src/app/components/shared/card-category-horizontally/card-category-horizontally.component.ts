import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon, IonCard } from "@ionic/angular/standalone";
import { Category } from 'src/app/common/models/category.model';
import { CategoryService } from 'src/app/common/services/category.service';

@Component({
  selector: 'app-card-category-horizontally',
  templateUrl: './card-category-horizontally.component.html',
  styleUrls: ['./card-category-horizontally.component.scss'],
  imports: [CommonModule, IonIcon, IonCard],
})
export class CardCategoryHorizontallyComponent implements OnInit {

  categoryData: Category[] = [];

  constructor(private categoryService: CategoryService) { }

  defaultCategories: Category[] = [
    { id: '1', key: 'design', name: 'Diseño', colorClass: 'realm-design', icon: 'brush' },
    { id: '2', key: 'dev', name: 'Desarrollo', colorClass: 'realm-dev', icon: 'terminal' },
    { id: '3', key: 'marketing', name: 'Marketing', colorClass: 'realm-marketing', icon: 'analytics' },
    { id: '4', key: 'primary', name: 'Principal', colorClass: 'realm-circle', icon: 'star' },
    { id: '5', key: 'innovation', name: 'Innovación', colorClass: 'realm-innovation', icon: 'rocket' },
    { id: '6', key: 'heal', name: 'Salud', colorClass: 'realm-heal', icon: 'heart' },
    { id: '7', key: 'study', name: 'Estudio', colorClass: 'realm-study', icon: 'school' },
    { id: '8', key: 'funny', name: 'Diversión', colorClass: 'realm-funny', icon: 'happy' }
  ];

  ngOnInit() {
    // Obtener categorías guardadas en el servicio (localStorage)
    const savedCategories = this.categoryService.getAll();

    if (savedCategories && savedCategories.length > 0) {
      // Usar las guardadas
      this.categoryData = savedCategories;
    } else {
      // Usar las categorías por defecto
      this.categoryData = [...this.defaultCategories];
      // Guardar estas categorías iniciales en localStorage
      this.categoryData.forEach(cat => this.categoryService.create(cat));
    }

    console.log('CATEGORIES LOADED: ', this.categoryData);

    // Preseleccionar categoría si se proporcionó
    if (this.selectedCategoryName) {
      const category = this.categoryData.find(cat => cat.name === this.selectedCategoryName);
      if (category) {
        this.selectedCategoryIds = [category.id];
      }
    }
  }


  // seleccion de catagorias dependiendo de variable multiple
  @Input() multiple = false;

  // Input para preseleccionar categoría por nombre
  @Input() selectedCategoryName?: string;

  // Output para emitir la categoría seleccionada
  // @Output() categorySelected = new EventEmitter<{ id: number, name: string, colorClass: string, icon: string }>();
  // @Output() categorySelected = new EventEmitter<Category>();

  selectedCategoryIds: string[] = []
  selectedCategoryKeys: string[] = []

  @Output() categorySelected = new EventEmitter<Category[]>();

  selectCategory(category: Category) {
    const index = this.selectedCategoryIds.indexOf(category.id);

    if (index > -1) {
      // Deseleccionar
      this.selectedCategoryIds.splice(index, 1);
    } else {
      if (!this.multiple) {
        this.selectedCategoryIds = [];
      }
      this.selectedCategoryIds.push(category.id);
    }

    // Emitir array completo
    const selectedCategories = this.categoryData.filter(cat => this.selectedCategoryIds.includes(cat.id));
    this.categorySelected.emit(selectedCategories);

    console.log('IDs de categorías seleccionadas:', this.selectedCategoryIds);
  }



}
