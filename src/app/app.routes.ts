import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'quests',
    pathMatch: 'full'
  },
  {
    path: 'categories',
    loadComponent: () => import('./components/categories/categories.component')
      .then(m => m.CategoriesComponent),

  },
  {
    path: 'quests',
    loadComponent: () => import('./components/quest-cards/quest-cards.component')
      .then(m => m.QuestCardsComponent),
  },
  {
    path: 'quests/monthly',
    loadComponent: () => import('./components/quest-cards/quest-cards.component')
      .then(m => m.QuestCardsComponent),
  },
  {
    path: 'quests/add',
    loadComponent: () => import('./components/edits/new-quest/new-quest.component')
      .then(m => m.NewQuestComponent),
  },
  {
    path: 'category/add',
    loadComponent: () => import('./components/edits/edit-category/edit-category.component')
      .then(m => m.EditCategoryComponent),
  },
  {
    path: 'category/add/:id',
    loadComponent: () => import('./components/edits/edit-category/edit-category.component')
      .then(m => m.EditCategoryComponent),
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/quest-cards/quest-cards.component')
      .then(m => m.QuestCardsComponent),

  },
  {
    path: '**',
    redirectTo: '/quests',
    pathMatch: 'full'
  }
];