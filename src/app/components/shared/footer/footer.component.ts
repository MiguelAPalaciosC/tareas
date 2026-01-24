import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { 
  IonIcon, 
  IonFooter, 
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone: true,
  imports: [
    IonIcon, 
    IonFooter, 
    IonToolbar,
    CommonModule
  ]
})
export class FooterComponent implements OnInit, OnDestroy {
  
  activeTab: string = 'daily';
  
  // Rutas de navegación
  navItems = [
    { id: 'categories', label: 'Categorías', icon: 'grid', route: '/categories' },
    { id: 'daily', label: 'Diarios', icon: 'sunny', route: '/quests' },
    { id: 'add', label: 'Agregar', icon: 'add', route: null, isAddButton: true },
    { id: 'monthly', label: 'Mensuales', icon: 'calendar', route: '/quests/monthly' },
    { id: 'profile', label: 'Perfil', icon: 'person', route: '/profile' }
  ];

  private routerSubscription: Subscription | undefined;

  constructor(private router: Router) {
    this.checkCurrentRoute();
  }

  ngOnInit() {
    // Verificar la ruta actual al inicializar
    this.checkCurrentRoute();
    
    // Escuchar cambios en la navegación
    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkCurrentRoute();
    });
  }

  ngOnDestroy() {
    // Limpiar la suscripción al destruir el componente
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  private checkCurrentRoute(): void {
    const currentUrl = this.router.url;
    
    // Determinar qué tab está activa basada en la URL actual
    if (currentUrl.includes('/categories')) {
      this.activeTab = 'categories';
    } else if (currentUrl.includes('/quests/monthly')) {
      this.activeTab = 'monthly';
    } else if (currentUrl.includes('/quests')) {
      this.activeTab = 'daily';
    } else if (currentUrl.includes('/profile')) {
      this.activeTab = 'profile';
    } else {
      // Por defecto, si no coincide con ninguna ruta conocida
      this.activeTab = 'daily';
    }
  }

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
    
    // Encontrar el item de navegación correspondiente
    const navItem = this.navItems.find(item => item.id === tabId);
    
    if (navItem && navItem.route) {
      // Navegar a la ruta correspondiente
      this.router.navigate([navItem.route]);
    }
  }

  addQuest(): void {
    console.log('Add new quest clicked');
    
    // Navegar a la página de agregar quest o abrir modal
    if (this.activeTab != 'categories') {
      this.router.navigate(['/quests/add']);
    } else {
      this.router.navigate(['/category/add']);
    }
    
    // También se podría emitir un evento si el componente padre necesita manejarlo
    // this.addQuestEvent.emit();
  }

  // Método para verificar si una tab está activa
  isTabActive(tabId: string): boolean {
    return this.activeTab === tabId;
  }

  // Método para obtener la clase CSS para un botón
  getButtonClass(tabId: string): string {
    const baseClass = 'nav-button';
    return this.isTabActive(tabId) ? `${baseClass} active` : baseClass;
  }
}