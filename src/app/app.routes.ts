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
    children: [
      {
        path: '',
        loadComponent: () => import('./components/quest-cards/quest-cards.component')
          .then(m => m.QuestCardsComponent),

      },
      {
        path: 'monthly',
        loadComponent: () => import('./components/quest-cards/quest-cards.component')
          .then(m => m.QuestCardsComponent),

      },
      {
        path: 'add',
        loadComponent: () => import('./components/edits/new-quest/new-quest.component')
          .then(m => m.NewQuestComponent),

      }
    ]
  },
  {
    path: 'category',
    children: [
      {
        path: 'add',
        loadComponent: () => import('./components/edits/edit-category/edit-category.component')
          .then(m => m.EditCategoryComponent),

      }
    ]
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