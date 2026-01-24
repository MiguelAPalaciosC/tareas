import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon, IonCard } from "@ionic/angular/standalone";

@Component({
  selector: 'app-card-category-horizontally',
  templateUrl: './card-category-horizontally.component.html',
  styleUrls: ['./card-category-horizontally.component.scss'],
  imports: [CommonModule, IonContent, IonIcon, IonCard],
})
export class CardCategoryHorizontallyComponent implements OnInit {

  constructor() { }

  ngOnInit() { }

  categories = [
    { id: 1, name: 'Diseño', icon: 'brush', colorClass: 'realm-design' },
    { id: 2, name: 'Desarrollo', icon: 'terminal-outline', colorClass: 'realm-dev' },
    { id: 3, name: 'Marketing', icon: 'megaphone-outline', colorClass: 'realm-marketing' },
    { id: 4, name: 'Principal', icon: 'star', colorClass: 'primary' },
    { id: 5, name: 'Innovación', icon: 'rocket-outline', colorClass: 'realm-design' },
    { id: 6, name: 'Estrategia', icon: 'analytics-outline', colorClass: 'realm-marketing' },
    // ... más categorías
  ];

  selectedCategories: number[] = [];

  selectCategory(categoryId: number) {
    const index = this.selectedCategories.indexOf(categoryId);

    if (index > -1) {
      this.selectedCategories.splice(index, 1);
    } else {
      this.selectedCategories.push(categoryId);
    }

    console.log('Selected categories:', this.selectedCategories);
  }


}