import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavController } from '@ionic/angular/standalone';
import {
  IonIcon,
  IonFooter,
  IonToolbar,
} from '@ionic/angular/standalone';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  route: string | null;
  isAddButton?: boolean;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonFooter,
    IonToolbar,
    RouterModule,
    CommonModule,
  ]
})
export class FooterComponent implements OnInit, OnDestroy {

  activeTab: string = 'daily';

  navItems: NavItem[] = [
    { id: 'categories', label: 'Categorías', icon: 'grid-outline', route: '/categories' },
    { id: 'daily', label: 'Diarios', icon: 'sunny', route: '/quests' },
    { id: 'add', label: '', icon: 'add', route: null, isAddButton: true },
  ];

  private routerSubscription?: Subscription;

  constructor(
    private router: Router,
    private navCtrl: NavController // 👈 Inyecta NavController
  ) {}

  ngOnInit(): void {
    this.updateActiveTab();

    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateActiveTab();
    });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  private updateActiveTab(): void {
    let url = this.router.url;
    
    // Limpia el hash (#) de la URL si existe
    url = url.split('#')[0].split('?')[0];
    
    console.log('Current URL:', url); // 👈 Para debugging
    
    if (url.includes('/categories')) {
      this.activeTab = 'categories';
    } else if (url.includes('/quests/monthly')) {
      this.activeTab = 'monthly';
    } else if (url.includes('/quests')) {
      this.activeTab = 'daily';
    } else if (url.includes('/profile')) {
      this.activeTab = 'profile';
    } else if (url === '/' || url === '') {
      this.activeTab = 'daily';
    }
  }

  setActiveTab(tabId: string): void {
    if (tabId !== 'add') {
      this.activeTab = tabId;
    }
  }

  // 👇 Método mejorado usando NavController
  navigateTo(route: string | null, tabId: string): void {
    if (route) {
      console.log('Navigating to:', route); // 👈 Para debugging
      this.setActiveTab(tabId);
      
      // Usa navigateForward para mejor animación en móviles
      this.navCtrl.navigateForward(route).then(() => {
        console.log('Navigation completed');
      }).catch(err => {
        console.error('Navigation error:', err);
      });
    }
  }

  addQuest(): void {
    const route = this.activeTab === 'categories' 
      ? '/category/add' 
      : '/quests/add';
    
    console.log('Adding quest, navigating to:', route); // 👈 Para debugging
    this.navCtrl.navigateForward(route);
  }

  isActive(tabId: string): boolean {
    return this.activeTab === tabId;
  }
}