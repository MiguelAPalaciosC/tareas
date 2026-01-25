import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavController } from '@ionic/angular/standalone';
import {
  IonIcon,
  IonFooter,
  IonToolbar,
} from '@ionic/angular/standalone';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { Component, OnDestroy, OnInit } from '@angular/core';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  route: string;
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
    CommonModule
  ]
})
export class FooterComponent implements OnInit, OnDestroy {

  activeTab: string = 'daily';

  navItems: NavItem[] = [
    { id: 'categories', label: 'Categorías', icon: 'grid-outline', route: '/categories' },
    { id: 'add', label: '', icon: 'add', route: '', isAddButton: true },
    { id: 'daily', label: 'Diarios', icon: 'sunny', route: '/quests' },
  ];

  private routerSubscription?: Subscription;

  constructor(
    private router: Router,
    private navCtrl: NavController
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
    
    // Limpiar hash y query params
    url = url.split('#').pop() || url;
    url = url.split('?')[0];
    
    console.log('Current URL:', url);
    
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
    
    console.log('Active tab:', this.activeTab);
  }

  navigateTo(route: string, tabId: string): void {
    console.log('Navigating to:', route, 'Tab:', tabId);
    
    if (tabId !== 'add') {
      this.activeTab = tabId;
    }
    
    // Usar NavController para navegación en móvil
    this.navCtrl.navigateForward(route, {
      animated: true,
      animationDirection: 'forward'
    }).then(() => {
      console.log('Navigation completed');
    }).catch(err => {
      console.error('Navigation error:', err);
    });
  }

  addQuest(): void {
    const route = this.activeTab === 'categories' 
      ? '/category/add' 
      : '/quests/add';
    
    console.log('Adding quest, navigating to:', route);
    
    this.navCtrl.navigateForward(route, {
      animated: true,
      animationDirection: 'forward'
    });
  }

  isActive(tabId: string): boolean {
    return this.activeTab === tabId;
  }
}