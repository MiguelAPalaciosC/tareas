import { Component, Input, OnInit } from '@angular/core';
import { Category } from 'src/app/common/models/category.model';
import { ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from 'src/app/common/services/category.service';
import { IonicModule } from "@ionic/angular";
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryFormService } from 'src/app/common/services/categoryform.service';


@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrls: ['./edit-category.component.scss'],
  imports: [CommonModule, FormsModule, IonicModule]
})
export class EditCategoryComponent implements OnInit {
  @Input() categoryToEdit?: Category;

  categoryData!: Category;

  isEditing = false;

  constructor(
    private categoryFormService: CategoryFormService,
    private router: Router,
    private categoryService: CategoryService,
    private toastController: ToastController,
    private route: ActivatedRoute) { }

  categories: Category[] = [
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
    // Llamar la función para cargar datos al inicializar
    this.loadCategory();

    // Suscribirse a los cambios de la ruta
    this.route.params.subscribe(() => {
      this.loadCategory();
    });
  }

  private loadCategory() {
    // Primero verificar si hay ID en la ruta (prioridad alta)
    const categoryId = this.route.snapshot.paramMap.get('id');
    if (categoryId) {
      const category = this.categoryService.getById(categoryId);
      if (category) {
        this.categoryData = { ...category };
        this.isEditing = true;
        console.log("Category loaded by ID: ", category);
        return;
      }
    }
    
    // Si no hay ID, verificar el servicio
    const edit = this.categoryFormService.categoryToEdit;
    if (edit) {
      this.categoryData = { ...edit };
      this.isEditing = true;
      this.categoryFormService.categoryToEdit = undefined;
      console.log("Category loaded from service: ", edit);
    } else {
      // Nueva categoría
      this.categoryData = {
        id: crypto.randomUUID(),
        name: '',
        key: 'design',
        icon: 'folder',
        colorClass: 'realm-blue'
      };
      this.isEditing = false;
      console.log("New category created");
    }
  }

  resetForm() {
    this.categoryData = {
      id: crypto.randomUUID(),
      name: '',
      key: 'design',
      icon: 'folder',
      colorClass: 'realm-blue'
    }
  }

  isFormValid(): boolean {
    return !!(this.categoryData.name?.trim() && this.categoryData.key?.trim());
  }

  private setCategoryPropertiesByIcon(icon: string) {
    const matched = this.categories.find(cat => cat.icon === icon);
    if (matched) {
      this.categoryData.key = matched.key;
      this.categoryData.colorClass = matched.colorClass;
    }
  }


  async saveCategory() {
    if (!this.isFormValid()) {
      await this.showToast('Completa todos los campos', 'warning');
      return;
    }

    this.setCategoryPropertiesByIcon(this.categoryData.icon);

    if (this.isEditing) {
      this.categoryService.update(this.categoryData.id, this.categoryData);
      await this.showToast('Categoría actualizada', 'success');
      this.goToCategoriesList();
    } else {
      this.categoryService.create(this.categoryData);
      await this.showToast('Categoría creada', 'success');
      this.goToCategoriesList();
    }
  }

  cancelCategory() {
    // Aquí puedes resetear o navegar atrás
    this.resetForm();
    this.goToCategoriesList();
  }

  private async showToast(message: string, color: 'success' | 'warning' | 'danger') {
    const toast = await this.toastController.create({ message, color, duration: 2000 });
    await toast.present();
  }


  selectIcon(icon: string) {
    this.categoryData.icon = icon;
    console.log("Icono: " + icon);
  }

  // Navegar a lista de quests
  private goToCategoriesList() {
    this.router.navigate(['/categories']);
  }
}
