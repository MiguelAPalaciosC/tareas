import { Routes } from '@angular/router';
import { CategoriesComponent } from './components/categories/categories.component';
import { QuestCardsComponent } from './components/quest-cards/quest-cards.component';

export const routes: Routes = [
  {
    path: '',
    component: QuestCardsComponent,
    pathMatch: 'full'
  },
  {
    path: 'categories',
    component: CategoriesComponent
  },
  {
    path: 'quests',
    component: QuestCardsComponent
  },
  {
    path: 'quests/monthly',
    component: QuestCardsComponent
  },
  {
    path: 'quests/add',
    component: QuestCardsComponent
  },
  {
    path: 'profile',
    component: QuestCardsComponent
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];