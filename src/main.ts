import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({
      mode: 'md', // Modo Material Design para Android
      animated: true,
      rippleEffect: true
    }),
    provideRouter(routes),
    // CRÍTICO: Esta línea hace que las rutas funcionen en móvil
    { provide: LocationStrategy, useClass: HashLocationStrategy }
  ],
}).catch(err => console.error('Bootstrap error:', err));