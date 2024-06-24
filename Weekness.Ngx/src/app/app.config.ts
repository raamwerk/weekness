import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provide } from './@core/util/provider-builder';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('NL'),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
  ]
};
