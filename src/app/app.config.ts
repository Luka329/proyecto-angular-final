import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideHttpClient()
    // Quitamos 'provideClientHydration' temporalmente para que Angular 
    // no se confunda mientras arreglamos la carga del componente
  ]
};