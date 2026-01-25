import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonItem, IonItemSliding, IonItemOption, IonItemOptions, IonIcon } from '@ionic/angular/standalone';
import { CardCategoryComponent } from '../shared/card-category/card-category.component';
import { CategoryService } from 'src/app/common/services/category.service';
import { Category } from 'src/app/common/models/category.model';
import { Router } from '@angular/router';
import { CategoryFormService } from 'src/app/common/services/categoryform.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
  standalone: true,
  imports: [IonIcon,
    CommonModule,
    IonContent,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    CardCategoryComponent
  ]

})
export class CategoriesComponent implements OnInit {

  constructor(private categoryFormService: CategoryFormService, private router: Router, private categoryService: CategoryService) { }

  categoryData: Category[] = [];
  categoryToEdit?: Category;
  isEditing: boolean = false;

  // Categorías estáticas iniciales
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
  }

  editCategory(categoria: Category) {
    this.categoryFormService.categoryToEdit = { ...categoria };
    // Navegar con ID para edición
    this.router.navigate(['/category/add', categoria.id]);
  }

  deleteCategory(categoryId: string) {
    this.categoryService.delete(categoryId);
    // También eliminar localmente del array para refrescar UI
    this.categoryData = this.categoryData.filter(c => c.id !== categoryId);
  }


}