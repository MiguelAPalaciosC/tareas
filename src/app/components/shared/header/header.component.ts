import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonIcon, 
  IonMenuButton,
  IonAvatar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    IonHeader, 
    IonToolbar, 
    IonIcon, 
    IonMenuButton,
    IonAvatar,
    CommonModule
  ]
})
export class HeaderComponent implements OnInit {
  
  // User data
  userName: string = 'MiguelDeveloper';
  userLevel: number = 15;
  userProgress: number = 75;

  constructor(private router: Router) {}

  ngOnInit() {
    // Simple initialization
  }

  // Navigation
  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}