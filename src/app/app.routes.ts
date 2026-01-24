import { Routes } from '@angular/router';
import { CategoriesComponent } from './components/categories/categories.component';
import { QuestCardsComponent } from './components/quest-cards/quest-cards.component';
import { NewQuestComponent } from './components/edits/new-quest/new-quest.component';
import { EditCategoryComponent } from './components/edits/edit-category/edit-category.component';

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
    component: NewQuestComponent
  },
  {
    path: 'category/add',
    component: EditCategoryComponent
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