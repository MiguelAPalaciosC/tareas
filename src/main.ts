import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withHashLocation  } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { addIcons } from 'ionicons';
import { 
  grid, sunny, add, calendar, person, arrowBack, closeCircle, constructOutline,
  pencil, folder, image, analytics, terminal, brush, star, rocket, heart,
  school, happy, flame, gridOutline, trashOutline, createOutline
} from 'ionicons/icons';

// Registrar iconos globalmente
addIcons({
  'grid': grid,
  'sunny': sunny,
  'add': add,
  'calendar': calendar,
  'person': person,
  'arrow_back': arrowBack,
  'arrow_back-outline': arrowBack,
  'close-circle': closeCircle,
  'construct-outline': constructOutline,
  'edit_note': pencil,
  'folder': folder,
  'image': image,
  'analytics': analytics,
  'terminal': terminal,
  'brush': brush,
  'star': star,
  'rocket': rocket,
  'heart': heart,
  'school': school,
  'flame': flame,
  'happy': happy,
  'grid-outline': gridOutline,
  'trash-outline': trashOutline,
  'create-outline': createOutline,
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },

    provideRouter(routes, withHashLocation()),
    provideIonicAngular(),
    // CRÍTICO: Esta línea hace que las rutas funcionen en móvil
  ],
}).catch(err => console.error('Bootstrap error:', err));