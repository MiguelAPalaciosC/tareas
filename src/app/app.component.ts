import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { FooterComponent } from './components/shared/footer/footer.component';
import { HeaderComponent } from "./components/shared/header/header.component";

@Component({
  selector: 'app-root',
  template: `
    <ion-app>
      <app-header></app-header>
      <ion-router-outlet></ion-router-outlet>
      <app-footer></app-footer>
    </ion-app>
  `,
  standalone: true,
  imports: [IonApp, IonRouterOutlet, FooterComponent, HeaderComponent],
})
export class AppComponent {
  constructor() {
    console.log('App initialized');
  }
}