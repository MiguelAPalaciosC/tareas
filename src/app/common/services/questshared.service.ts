import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class QuestSharedService {
  private refreshSubject = new BehaviorSubject<void>(undefined);
  refresh$ = this.refreshSubject.asObservable();

  // metodo para refrescar la vista de lista de tareas cuando se crea una
  triggerRefresh() {
    this.refreshSubject.next();
  }
}
