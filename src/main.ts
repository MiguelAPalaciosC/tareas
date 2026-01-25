import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { defineCustomElements } from 'ionicons/dist/loader';
import { 
  rocketOutline,
  megaphoneOutline,
  flame, 
  chevronDown, 
  add, 
  businessOutline, 
  sunny, 
  calendarOutline, 
  shieldOutline, 
  cutOutline, 
  terminalOutline, 
  brushOutline,
  grid,
  person,
  cloud,
  server,
  globe,
  phonePortrait,
  colorPalette,
  sync,
  shieldCheckmark,
  bug,
  cube,
  analytics,
  barChart,
  people,
  mic,
  star,
  code,
  menu
} from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getAnalytics, provideAnalytics, ScreenTrackingService, UserTrackingService } from '@angular/fire/analytics';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { getRemoteConfig, provideRemoteConfig } from '@angular/fire/remote-config';
import { environment } from './environments/environment.prod';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { appConfig } from './app/app.config';

addIcons({ 
  rocketOutline,
  megaphoneOutline,
  flame, 
  chevronDown, 
  add, 
  businessOutline, 
  sunny, 
  calendarOutline, 
  shieldOutline, 
  cutOutline, 
  terminalOutline, 
  brushOutline,
  grid,
  person,
  cloud,
  server,
  globe,
  phonePortrait,
  colorPalette,
  sync,
  shieldCheckmark,
  bug,
  cube,
  analytics,
  barChart,
  people,
  mic,
  star,
  code,
  menu
});

defineCustomElements(window);

bootstrapApplication(AppComponent, appConfig);

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    ScreenTrackingService,
    UserTrackingService,
    provideFirestore(() => getFirestore()), 
    provideStorage(() => getStorage()), 
    provideRemoteConfig(() => getRemoteConfig()),
    { provide: LocationStrategy, useClass: HashLocationStrategy }
  ],
});