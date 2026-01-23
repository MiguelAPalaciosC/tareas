import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { ITask } from '../common/models/tasks.model';

@Component({
  selector: 'app-main',
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
  standalone: true,
  imports: [IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, RouterLink, IonList, IonLabel]
})
export class MainPage implements OnInit {

  tasks: ITask[] = [];

  constructor() { 
    this.loadtask();
  }

  ngOnInit() {
  }

  loadtask () {
    const task1 = {
      nombre: 'Diseñar el modelo de la aplicacion',
      descripcion: 'Crear modelos de la aplicacion para mejorar estructura',
      categoria: 'Modelado'
    }
    const task2 = {
      nombre: 'Diseñar el modelo de la base de datos',
      descripcion: 'Crear modelos de la base de datos para tener mejor estructura',
      categoria: 'BD'
    }

    this.tasks.push(task1);
    this.tasks.push(task2);
  }

}
