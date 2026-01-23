import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '', loadComponent: () => import('./main/main.page').then(m => m.MainPage)
  },
  {
    path: 'task-list',
    loadComponent: () => import('./task-list/task-list.page').then( m => m.TaskListPage)
  }
];
