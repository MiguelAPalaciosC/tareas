import { ChangeDetectionStrategy, Component, ElementRef, OnInit, QueryList, ViewChildren, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GestureController, Gesture } from '@ionic/angular';
import { BehaviorSubject, Observable } from 'rxjs';
import { ComponentState } from 'src/app/common/models/componentstate.model';
import { Quest } from 'src/app/common/models/quest.model';
import { CardCategoryHorizontallyComponent } from '../shared/card-category-horizontally/card-category-horizontally.component';
import { QuestService } from 'src/app/services/quest.service';
import { QuestSharedService } from 'src/app/common/services/questshared.service';
import { Category } from 'src/app/common/models/category.model';

@Component({
  selector: 'app-quest-cards',
  standalone: true,
  imports: [CommonModule, IonicModule, CardCategoryHorizontallyComponent],
  templateUrl: './quest-cards.component.html',
  styleUrls: ['./quest-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class QuestCardsComponent implements OnInit {
  private stateSubject = new BehaviorSubject<ComponentState>({
    activeTab: 'daily',
    userXp: 65,
    isLoading: true,
    processedQuests: []
  });

  state$: Observable<ComponentState> = this.stateSubject.asObservable();
  @ViewChildren('cardWrapper', { read: ElementRef }) cardWrappers!: QueryList<ElementRef>;
  @ViewChildren('swipeFeedback', { read: ElementRef }) swipeFeedbacks!: QueryList<ElementRef>;
  selectedCategoryNames: string[] = [];

  constructor(
    private gestureCtrl: GestureController,
    private questService: QuestService,
    private cdr: ChangeDetectorRef,
    private questSharedService: QuestSharedService
  ) { }

  ngOnInit() {
    console.log('QuestCardsComponent initialized');

    this.loadQuests();

    this.questSharedService.refresh$.subscribe(() => {
      this.applyCategoryFilter();
    });

    // Suscribirse a cambios en el servicio de quests
    this.questService.getQuests().subscribe(() => {
      console.log('Quests updated in service, refreshing...');
      this.applyCategoryFilter();
    });
  }


  public loadQuests(): void {
    console.log('Loading quests...');
    this.applyCategoryFilter();
  }


  getDifficultyArray(difficulty: number): boolean[] {
    return [
      difficulty >= 1,
      difficulty >= 2,
      difficulty >= 3
    ];
  }

  trackByQuestId(index: number, quest: Quest): string {
    return quest.id;
  }

  setActiveTab(tab: string): void {
    this.stateSubject.next({
      ...this.stateSubject.value,
      activeTab: tab
    });
    console.log('Tab changed to:', tab);
  }

  // Método para actualizar quests después de cambios externos
  refreshQuests(): void {
    this.loadQuests();
  }

  ngAfterViewInit() {
    this.cardWrappers.forEach((cardRef, index) => {
      const quest = this.stateSubject.value.processedQuests[index];
      const feedbackEl = cardRef.nativeElement.querySelector('.swipe-feedback') as HTMLElement;

      const gesture: Gesture = this.gestureCtrl.create({
        el: cardRef.nativeElement,
        gestureName: 'swipe',
        onMove: ev => {
          // mover tarjeta
          cardRef.nativeElement.style.transform = `translateX(${ev.deltaX}px) rotate(${ev.deltaX / 20}deg)`;

          if (feedbackEl) {
            // izquierda = eliminar
            if (ev.deltaX < 0) {
              feedbackEl.style.backgroundColor = 'red';
              feedbackEl.style.justifyContent = 'flex-end';
              feedbackEl.querySelector('ion-icon')!.setAttribute('name', 'trash');
              feedbackEl.style.opacity = '0.8';
            }
            // derecha = completar
            else if (ev.deltaX > 0) {
              feedbackEl.style.backgroundColor = 'green';
              feedbackEl.style.justifyContent = 'flex-start';
              feedbackEl.querySelector('ion-icon')!.setAttribute('name', 'checkmark');
              feedbackEl.style.opacity = '0.8';
            } else {
              feedbackEl.style.opacity = '0';
            }
          }
        },
        onEnd: ev => {
          feedbackEl.style.opacity = '0'; // desaparecer feedback al soltar
          this.handleSwipe(ev, quest, cardRef.nativeElement);
        }
      });

      gesture.enable(true);
    });
  }

  private setupGestures(): void {
    if (!this.cardWrappers || this.cardWrappers.length === 0) {
      console.warn('No card wrappers found');
      return;
    }

    const quests = this.stateSubject.value.processedQuests;
    if (!quests || quests.length === 0) {
      console.warn('No quests found');
      return;
    }

    this.cardWrappers.forEach((cardRef, index) => {
      const quest = quests[index];
      if (!quest || !cardRef?.nativeElement) {
        console.warn(`Quest or card element not found at index ${index}`);
        return;
      }

      const feedbackEl = cardRef.nativeElement.querySelector('.swipe-feedback') as HTMLElement;
      try {
        const gesture: Gesture = this.gestureCtrl.create({
          el: cardRef.nativeElement,
          gestureName: 'swipe',

          onMove: ev => {

            // mover tarjeta
            cardRef.nativeElement.style.transform = `translateX(${ev.deltaX}px) rotate(${ev.deltaX / 20}deg)`;

            if (feedbackEl) {
              // izquierda = eliminar
              if (ev.deltaX < 0) {
                feedbackEl.style.backgroundColor = 'red';
                feedbackEl.style.justifyContent = 'flex-end';
                feedbackEl.querySelector('ion-icon')!.setAttribute('name', 'trash');
                feedbackEl.style.opacity = '0.8';
              }
              // derecha = completar
              else if (ev.deltaX > 0) {
                feedbackEl.style.backgroundColor = 'green';
                feedbackEl.style.justifyContent = 'flex-start';
                feedbackEl.querySelector('ion-icon')!.setAttribute('name', 'checkmark');
                feedbackEl.style.opacity = '0.8';
              } else {
                feedbackEl.style.opacity = '0';
              }
            }
          },
          onEnd: ev => this.handleSwipe(ev, quest, cardRef.nativeElement)
        });
        gesture.enable(true);
      } catch (error) {
        console.error(`Error creating gesture for card ${index}:`, error);
      }
    });
  }

  handleSwipe(ev: any, quest: Quest, cardEl: HTMLElement) {
    if (!quest || !cardEl) {
      console.warn('Quest or card element is missing in handleSwipe');
      return;
    }

    const threshold = 150; // px para considerar swipe
    if (ev.deltaX > threshold) {
      // Swipe a la derecha: completar quest
      console.log('Completing quest:', quest.title);
      const completed = this.questService.completeQuest(quest.id);
      if (completed) {
        cardEl.style.transform = 'translateX(100%)';
        cardEl.style.transition = 'transform 0.3s ease-out';

        // Forzar detección de cambios después de la animación
        setTimeout(() => {
          this.applyCategoryFilter();
          this.cdr.detectChanges();
        }, 300);
      }
    } else if (ev.deltaX < -threshold) {
      // Swipe a la izquierda: eliminar quest
      console.log('Deleting quest:', quest.title);
      const deleted = this.questService.deleteQuest(quest.id);
      if (deleted) {
        cardEl.style.transform = 'translateX(-100%)';
        cardEl.style.transition = 'transform 0.3s ease-out';

        // Forzar detección de cambios después de la animación
        setTimeout(() => {
          this.applyCategoryFilter();
          this.cdr.detectChanges();
        }, 300);
      }
    } else {
      // Swipe pequeño: volver al centro
      cardEl.style.transform = 'translateX(0px) rotate(0deg)';
      cardEl.style.transition = 'transform 0.2s ease-out';
    }
  }

  selectedCategoryKeys: string[] = [];

  onCategorySelected(categories: Category[]) {
    console.log('Categorías seleccionadas en QuestCards:', categories);

    // Guardar los keys
    this.selectedCategoryKeys = categories.map(c => c.name);

    this.applyCategoryFilter();
  }

  private applyCategoryFilter(): void {
    const allQuests = this.questService.getAllQuests();

    // Filtrar quests que no estén completadas (para mostrar solo las activas)
    const activeQuests = allQuests.filter(q => q.status !== 'completed');

    const filteredQuests = this.selectedCategoryKeys.length === 0
      ? activeQuests // mostrar todas si no hay ninguna seleccionada
      : activeQuests.filter(q => this.selectedCategoryKeys.includes(q.category)); // comparar con q.category

    const processedQuests = filteredQuests.map(quest => ({
      ...quest,
      difficultyArray: this.getDifficultyArray(quest.difficulty),
      completed: quest.status === 'completed',
      glowClass: quest.colorClass || 'realm-green',
      colorClass: quest.colorClass || 'realm-green',
      icon: quest.icon || 'terminal',
      difficulty: quest.difficulty || 2,
      xpReward: quest.xpReward || 250
    }));

    console.log('Quests filtradas (activas):', processedQuests);

    this.stateSubject.next({
      ...this.stateSubject.value,
      processedQuests,
      isLoading: false
    });

    // Forzar detección de cambios y reconstruir gestures
    setTimeout(() => {
      this.setupGestures();
      this.cdr.markForCheck();
    }, 100);
  }


}
