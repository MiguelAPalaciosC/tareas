import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonContent } from '@ionic/angular/standalone';
import { CardCategoryComponent } from '../shared/card-category/card-category.component';
import { CategoryService } from 'src/app/common/services/category.service';
import { Category } from 'src/app/common/models/category.model';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
  standalone: true,
  imports: [ 
    CommonModule,
    IonContent,
    CardCategoryComponent
  ]
})
export class CategoriesComponent implements OnInit {

  constructor(private categoryService: CategoryService) { }

  categoryData: Category[] = [];

  ngOnInit() {
    
    this.categoryData = this.categoryService.getAll();
    console.log('CATEGORIES LOADED: ', this.categoryData);
  }

}