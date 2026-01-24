import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonContent, IonCardContent } from '@ionic/angular/standalone';
import { CardCategoryComponent } from '../shared/card-category/card-category.component';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
  standalone: true,
  imports: [IonCardContent, 
    CommonModule,
    IonContent,
    CardCategoryComponent
  ]
})
export class CategoriesComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    console.log('CATEGORIES LOADED');
  }

}