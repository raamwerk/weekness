import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { authInterceptor } from './@core/interceptors/auth.interceptor';
import { errorInterceptor } from './@core/interceptors/error.interceptor';
import { provide } from './@core/util/provider-builder';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('nl'),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([
      errorInterceptor(),
      authInterceptor(),
    ])),
  ]
};
