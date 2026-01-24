import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject, Observable } from 'rxjs';
import { ComponentState } from 'src/app/common/models/componentstate.model';
import { Quest } from 'src/app/common/models/quest.model';
import { CardCategoryHorizontallyComponent } from '../shared/card-category-horizontally/card-category-horizontally.component';

@Component({
  selector: 'app-quest-cards',
  standalone: true,
  imports: [CommonModule, IonicModule, CardCategoryHorizontallyComponent],
  templateUrl: './quest-cards.component.html',
  styleUrls: ['./quest-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QuestCardsComponent implements OnInit {
  private stateSubject = new BehaviorSubject<ComponentState>({
    activeTab: 'daily',
    userXp: 65,
    isLoading: true,
    processedQuests: []
  });

  state$: Observable<ComponentState> = this.stateSubject.asObservable();

  quests: Quest[] = [
    {
      id: 1,
      title: 'Vencer al Dragón del Email',
      category: 'Reino del Código',
      description: 'Desarrollo • Inbox Zero',
      icon: 'terminal-outline',
      colorClass: 'color-primary',
      glowClass: 'glow-primary',
      difficulty: 2,
      reward: '+500 XP',
      badges: ['🛡️', '⚡']
    },
    {
      id: 2,
      title: 'Escudo de Reuniones',
      category: 'Ciudadela Admin',
      description: 'Gestión • Defensa Estratégica',
      icon: 'shield-outline',
      colorClass: 'color-blue',
      glowClass: 'glow-blue',
      difficulty: 1,
      reward: '+300 XP',
      badges: ['🛡️'],
      completed: true
    },
    {
      id: 3,
      title: 'Poción de Enfoque',
      category: 'Bosque Creativo',
      description: 'Diseño • Trabajo Profundo',
      icon: 'brush-outline',
      colorClass: 'color-purple',
      glowClass: 'glow-purple',
      difficulty: 3,
      reward: '+300 XP',
      badges: ['🛡️'],
      completed: true
    },
    {
      id: 4,
      title: 'Forja de Componentes',
      category: 'Reino del Código',
      description: 'Desarrollo • Angular Master',
      icon: 'logo-angular',
      colorClass: 'color-primary',
      glowClass: 'glow-primary',
      difficulty: 3,
      reward: '+750 XP',
      badges: ['💎'],
      progress: 25,
      timeLeft: '2h'
    },
    {
      id: 5,
      title: 'Batalla CSS',
      category: 'Reino del Código',
      description: 'Frontend • Grid Flexbox',
      icon: 'color-palette-outline',
      colorClass: 'color-primary',
      glowClass: 'glow-primary',
      difficulty: 2,
      reward: '+400 XP',
      badges: ['🎨']
    },
    {
      id: 6,
      title: 'Laboratorio de APIs',
      category: 'Reino del Código',
      description: 'Backend • REST Integration',
      icon: 'layers-outline',
      colorClass: 'color-purple',
      glowClass: 'glow-purple',
      difficulty: 3,
      reward: '+600 XP',
      badges: ['🔌'],
      progress: 60,
      timeLeft: '1h 15m'
    }
  ];

  ngOnInit() {
    console.log('QuestCardsComponent initialized');
    this.loadQuests();
  }

  private loadQuests(): void {
    console.log('Loading quests...');

    // Procesar todas las quests con difficultyArray
    const processedQuests = this.quests.map(quest => ({
      ...quest,
      difficultyArray: this.getDifficultyArray(quest.difficulty)
    }));

    console.log('Processed quests:', processedQuests);

    // Cargar inmediatamente (sin skeleton loading por ahora)
    this.stateSubject.next({
      activeTab: 'daily',
      userXp: 65,
      isLoading: false,
      processedQuests: processedQuests
    });
  }

  getDifficultyArray(difficulty: number): boolean[] {
    return [
      difficulty >= 1,
      difficulty >= 2,
      difficulty >= 3
    ];
  }

  trackByQuestId(index: number, quest: Quest): number {
    return quest.id;
  }

  setActiveTab(tab: string): void {
    this.stateSubject.next({
      ...this.stateSubject.value,
      activeTab: tab
    });
    console.log('Tab changed to:', tab);
  }

  addQuest(): void {
    console.log('Add new quest clicked');

    const newQuest: Quest = {
      id: Date.now(),
      title: 'Nueva Misión ' + new Date().toLocaleTimeString(),
      category: 'Reino del Código',
      description: 'Descripción dinámica',
      icon: 'flash-outline',
      colorClass: 'color-primary',
      glowClass: 'glow-primary',
      difficulty: Math.floor(Math.random() * 3) + 1,
      reward: '+' + (Math.floor(Math.random() * 500) + 100) + ' XP',
      badges: ['⭐'],
      difficultyArray: [false, false, false]
    };

    newQuest.difficultyArray = this.getDifficultyArray(newQuest.difficulty);

    const currentQuests = [...this.stateSubject.value.processedQuests];
    currentQuests.push(newQuest);

    this.stateSubject.next({
      ...this.stateSubject.value,
      processedQuests: currentQuests
    });

    console.log('Added new quest:', newQuest);
  }
}