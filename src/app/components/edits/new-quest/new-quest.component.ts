import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  AlertController,
  ToastController,
  LoadingController
} from '@ionic/angular/standalone';
import { Router, ActivatedRoute } from '@angular/router';
import { Quest } from 'src/app/common/models/quest.model';
import { QuestService } from 'src/app/services/quest.service';
import { CardCategoryHorizontallyComponent } from '../../shared/card-category-horizontally/card-category-horizontally.component';
import { IonicModule } from "@ionic/angular";
import { Category } from 'src/app/common/models/category.model';
import { QuestCardsComponent } from '../../quest-cards/quest-cards.component';
import { QuestSharedService } from 'src/app/common/services/questshared.service';

@Component({
  selector: 'app-new-quest',
  templateUrl: './new-quest.component.html',
  styleUrls: ['./new-quest.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardCategoryHorizontallyComponent, IonicModule]
})
export class NewQuestComponent implements OnInit {

  // Input para recibir quest a editar
  @Input() questToEdit?: Quest;

  // Datos del formulario
  questData: Quest = {
    id: Date.now(),
    title: '',
    description: '',
    category: 'frontend',
    kingdom: 'frontend',
    icon: 'terminal',
    colorClass: 'color-blue',
    glowClass: 'neon-border',
    dueDate: '',
    difficulty: 2,
    xpReward: 250,
    reward: '+250 XP',
    badges: [],
    tags: ['TRABAJO PROFUNDO'],
    createdAt: new Date(),
    status: 'pending'
  };

  // Estado auxiliar
  newTag: string = '';
  isEditing: boolean = false;
  editingQuestId: number | null = null;

  // Mapeos para UI
  difficultyMap = { 1: 'Fácil', 2: 'Medio', 3: 'Difícil' };

  categories: Category[] = [
    { id: 1, key: 'design', name: 'Diseño', colorClass: 'realm-design', icon: 'brush' },
    { id: 2, key: 'dev', name: 'Desarrollo', colorClass: 'realm-dev', icon: 'terminal' },
    { id: 3, key: 'marketing', name: 'Marketing', colorClass: 'realm-marketing', icon: 'analytics' },
    { id: 4, key: 'primary', name: 'Principal', colorClass: 'realm-primary', icon: 'star' },
    { id: 5, key: 'innovation', name: 'Innovación', colorClass: 'realm-innovation', icon: 'rocket' },
    { id: 6, key: 'strategy', name: 'Estrategia', colorClass: 'realm-strategy', icon: 'analytics' },
    { id: 7, key: 'heal', name: 'Salud', colorClass: 'realm-heal', icon: 'heart' },
    { id: 8, key: 'study', name: 'Estudio', colorClass: 'realm-study', icon: 'school' },
    { id: 9, key: 'funny', name: 'Diversión', colorClass: 'realm-funny', icon: 'happy' }
  ];

  // Mapeo de categorías del componente horizontal a nuestras categorías internas
  // Crear mapa de id a category key
  horizontalCategoryMap: { [id: number]: string } = this.categories.reduce(
    (acc, cat) => {
      acc[cat.id] = cat.key; // o cat.name si quieres
      return acc;
    },
    {} as { [id: number]: string }
  );

  horizontalCategoryMapName: { [id: number]: string } = this.categories.reduce(
    (acc, cat) => {
      acc[cat.id] = cat.name; // o cat.name si quieres
      return acc;
    },
    {} as { [id: number]: string }
  );


  // Mapeo inverso para mostrar texto
  categoryTextMap = {
    'design': 'Diseño',
    'frontend': 'Desarrollo',
    'other': 'Marketing',
    'devops': 'DevOps',
    'mobile': 'Mobile',
    'ai': 'AI',
    'data': 'Data',
    'security': 'Security',
    'softskills': 'Soft Skills'
  };

  // Mapeo de categorías a nombres legibles
  categoryMap = {
    'design': 'Diseño UX',
    'frontend': 'Frontend',
    'backend': 'Backend',
    'devops': 'DevOps',
    'mobile': 'Mobile',
    'ai': 'Machine Learning',
    'data': 'Data Analytics',
    'security': 'Cybersecurity',
    'softskills': 'Soft Skills',
    'other': 'Otra'
  };

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private alertController: AlertController,
    private toastController: ToastController,
    private loadingController: LoadingController,
    private questService: QuestService,
    private questSharedService: QuestSharedService
  ) { }

  ngOnInit() {
    this.initializeForm();
    this.checkIfEditing();
  }

  // Inicializar formulario con valores por defecto
  private initializeForm() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.questData.dueDate = tomorrow.toISOString();
  }

  // Verificar si estamos en modo edición
  private checkIfEditing() {
    // Verificar si hay una quest para editar via Input
    if (this.questToEdit) {
      this.isEditing = true;
      this.editingQuestId = this.questToEdit.id;
      this.questData = { ...this.questToEdit };
      this.ensureConsistentData();
      return;
    }

    // Verificar si hay un ID en los parámetros de ruta
    const questId = this.activatedRoute.snapshot.paramMap.get('id');
    if (questId) {
      this.loadQuestForEditing(parseInt(questId));
    }
  }

  // Asegurar que todos los datos sean consistentes
  private ensureConsistentData() {
    // Si tiene categoría pero no reino, inferir el reino
    if (this.questData.category && !this.questData.kingdom) {
      this.updateKingdomFromCategory(this.questData.category);
    }

    // Si tiene reino pero no categoría, establecer la categoría por defecto
    if (this.questData.kingdom && !this.questData.category) {
      this.selectKingdom(this.questData.kingdom);
    }

    // Asegurar que tenga propiedades visuales consistentes con la categoría
    if (this.questData.category) {
      this.updatePropertiesFromCategory(this.questData.category);
    }
  }

  // Actualizar propiedades basadas en la categoría (para el componente horizontal)
  private updatePropertiesFromCategory(category: string) {
    const categoryDisplayName = this.getCategoryDisplayName();

    // Encontrar la categoría en las categorías horizontales
    const horizontalCategories = [
      { id: 1, name: 'Diseño', icon: 'brush', colorClass: 'realm-design' },
      { id: 2, name: 'Desarrollo', icon: 'terminal-outline', colorClass: 'realm-dev' },
      { id: 3, name: 'Marketing', icon: 'megaphone-outline', colorClass: 'realm-marketing' },
      { id: 4, name: 'Principal', icon: 'star', colorClass: 'primary' },
      { id: 5, name: 'Innovación', icon: 'rocket-outline', colorClass: 'realm-design' },
      { id: 6, name: 'Estrategia', icon: 'analytics-outline', colorClass: 'realm-marketing' }
    ];

    const horizontalCategory = horizontalCategories.find(cat => cat.name === categoryDisplayName);
    if (horizontalCategory) {
      this.questData.colorClass = horizontalCategory.colorClass;
      this.questData.icon = horizontalCategory.icon;
    }
  }

  // Cargar quest específica para editar
  private loadQuestForEditing(questId: number) {
    const quest = this.questService.getQuestById(questId);
    if (quest) {
      this.isEditing = true;
      this.editingQuestId = questId;
      this.questData = { ...quest };
      this.ensureConsistentData();
    } else {
      this.showToast('No se encontró la misión para editar', 'warning');
      this.goToQuestList();
    }
  }

  // Validar formulario
  isFormValid(): boolean {
    return !!(
      this.questData.title?.trim() &&
      this.questData.category &&
      this.questData.difficulty > 0 &&
      this.questData.xpReward > 0
    );
  }

  // Crear o actualizar quest
  async createQuest() {
    if (!this.isFormValid()) {
      await this.showToast('Por favor completa todos los campos requeridos', 'warning');
      return;
    }

    const loading = await this.loadingController.create({
      message: this.isEditing ? 'Actualizando misión...' : 'Forjando misión...',
      spinner: 'circles'
    });

    await loading.present();

    try {
      // Preparar datos para guardar
      const questData = {
        ...this.questData,
        reward: `+${this.questData.xpReward} XP`,
        tags: this.questData.tags.length > 0 ? this.questData.tags : ['TRABAJO PROFUNDO'],
        colorClass: 'color-primary',
        glowClass: 'glow-primary',
      };

      let savedQuest: Quest | null = null;

      if (this.isEditing && this.editingQuestId) {
        // Actualizar quest existente
        savedQuest = this.questService.updateQuest(this.editingQuestId, questData);
        if (savedQuest) {
          this.questSharedService.triggerRefresh();
          await this.showToast('Misión actualizada con éxito', 'success');
        }
      } else {
        // Crear nueva quest
        const { id, createdAt, ...newQuestData } = questData;
        savedQuest = this.questService.createQuest(newQuestData);
        if (savedQuest) {
          this.questSharedService.triggerRefresh();
          await this.showToast('¡Misión forjada con éxito!', 'success');
        }
      }

      if (savedQuest) {
        this.resetForm();
        this.goToQuestList();
      } else {
        throw new Error('No se pudo guardar la misión');
      }

    } catch (error) {
      console.error('Error al procesar quest:', error);
      await this.showToast('Error al procesar la misión', 'danger');
    } finally {
      await loading.dismiss();
    }
  }

  // Cancelar operación
  async cancelQuest() {
    if (this.isEditing) {
      const alert = await this.alertController.create({
        header: 'Cancelar Edición',
        message: '¿Estás seguro de que deseas cancelar? Los cambios no se guardarán.',
        buttons: [
          {
            text: 'Seguir Editando',
            role: 'cancel'
          },
          {
            text: 'Cancelar',
            handler: () => {
              this.resetForm();
              this.goToQuestList();
            }
          }
        ]
      });

      await alert.present();
    } else {
      this.resetForm();
      this.goToQuestList();
    }
  }

  // Agregar etiqueta
  addTag(event: Event) {
    const input = event.target as HTMLInputElement;
    const tag = input.value?.trim();

    if (tag && !this.questData.tags.includes(tag)) {
      this.questData.tags.push(tag);
      this.newTag = '';
    }
  }


  // Remover etiqueta
  removeTag(index: number) {
    if (index >= 0 && index < this.questData.tags.length) {
      this.questData.tags.splice(index, 1);
    }
  }



  // Resetear formulario
  resetForm() {
    this.questData = {
      id: Date.now(),
      title: '',
      description: '',
      category: 'frontend',
      kingdom: 'frontend',
      icon: 'terminal',
      colorClass: 'color-blue',
      glowClass: 'neon-border',
      dueDate: '',
      difficulty: 2,
      xpReward: 250,
      reward: '+250 XP',
      badges: [],
      tags: ['TRABAJO PROFUNDO'],
      createdAt: new Date(),
      status: 'pending'
    };
    this.newTag = '';
    this.isEditing = false;
    this.editingQuestId = null;
    this.initializeForm();
  }

  // Métodos para la nueva UI

  // Seleccionar reino
  selectKingdom(kingdom: string) {
    // Guardar el reino seleccionado
    this.questData.kingdom = kingdom;

    // Mapear reino a categoría
    const kingdomCategoryMap: { [key: string]: string } = {
      'code': 'frontend',
      'design': 'design',
      'admin': 'devops',
      'fitness': 'other',
      'mind': 'softskills'
    };

    // Actualizar la categoría según el reino
    this.questData.category = kingdomCategoryMap[kingdom] || 'other';

    // Actualizar otros propiedades según el reino
    this.updateRealmProperties(kingdom);
  }

  // Actualizar propiedades visuales según el reino
  private updateRealmProperties(kingdom: string) {
    const realmProps: { [key: string]: { colorClass: string, icon: string } } = {
      'code': { colorClass: 'realm-green', icon: 'terminal' },
      'design': { colorClass: 'realm-purple', icon: 'brush' },
      'admin': { colorClass: 'realm-orange', icon: 'shield' },
      'fitness': { colorClass: 'realm-green', icon: 'fitness_center' },
      'mind': { colorClass: 'realm-blue', icon: 'psychology' }
    };

    const props = realmProps[kingdom] || realmProps['code'];
    this.questData.colorClass = props.colorClass;
    this.questData.icon = props.icon;
  }

  // Manejar selección de categoría desde componente horizontal
  onCategorySelected(category: Category) {
    console.log('Categoría seleccionada:', category);

    // Usar ID para obtener la key
    this.questData.category = this.horizontalCategoryMapName[category.id] || 'other';
    this.questData.colorClass = 'color-primary',
      this.questData.glowClass = 'glow-primary',
      this.questData.icon = category.icon;

    this.updateKingdomFromCategory(this.horizontalCategoryMap[category.id]);

    console.log('QuestData actualizado:', this.questData);
  }


  // Establecer dificultad
  setDifficulty(level: number) {
    this.questData.difficulty = level;
    console.log('Dificultad establecida:', level, 'QuestData actual:', this.questData);
  }



  // Obtener texto de dificultad
  getDifficultyText(): string {
    return this.difficultyMap[this.questData.difficulty as keyof typeof this.difficultyMap] || 'Medio';
  }

  // Obtener texto de categoría
  getCategoryText(): string {
    return this.categoryTextMap[this.questData.category as keyof typeof this.categoryTextMap] || 'Desarrollo';
  }

  // Obtener nombre de categoría para mostrar en componente horizontal
  getCategoryDisplayName(): string {
    const categoryTextMap: { [key: string]: string } = {
      'design': 'Diseño',
      'frontend': 'Desarrollo',
      'other': 'Marketing',
      'devops': 'Principal',
      'mobile': 'Innovación',
      'ai': 'Estrategia',
      'data': 'Marketing',
      'security': 'Principal',
      'softskills': 'Innovación'
    };

    return categoryTextMap[this.questData.category] || 'Desarrollo';
  }

  // Abrir modal de categorías
  async openCategoryModal() {
    const alert = await this.alertController.create({
      header: 'Seleccionar Categoría',
      inputs: Object.entries(this.categoryMap).map(([value, label]) => ({
        name: value,
        type: 'radio',
        label: label,
        value: value,
        checked: this.questData.category === value
      })),
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Seleccionar',
          handler: (value) => {
            if (value) {
              this.questData.category = value;
              // Actualizar reino inversamente si se selecciona categoría directamente
              this.updateKingdomFromCategory(value);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  // Actualizar reino basado en la categoría seleccionada
  private updateKingdomFromCategory(category: string) {
    const categoryKingdomMap: { [key: string]: string } = {
      'frontend': 'code',
      'design': 'design',
      'devops': 'admin',
      'mobile': 'code',
      'ai': 'mind',
      'data': 'admin',
      'security': 'admin',
      'softskills': 'mind',
      'other': 'fitness'
    };

    const kingdom = categoryKingdomMap[category] || 'code';
    this.questData.kingdom = kingdom;
    this.updateRealmProperties(kingdom);
  }

  // Actualizar lista de tags
  private updateTagList(tagName: string, add: boolean) {
    if (add && !this.questData.tags.includes(tagName)) {
      this.questData.tags.push(tagName);
    } else if (!add) {
      const index = this.questData.tags.indexOf(tagName);
      if (index > -1) {
        this.questData.tags.splice(index, 1);
      }
    }
  }

  // Navegar a lista de quests
  private goToQuestList() {
    this.router.navigate(['/quests']);
  }

  // Mostrar notificación
  private async showToast(message: string, color: 'success' | 'warning' | 'danger' = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'bottom',
      buttons: [
        {
          icon: 'close',
          role: 'cancel'
        }
      ]
    });

    await toast.present();
  }
}
