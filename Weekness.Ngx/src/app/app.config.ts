import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  LOCALE_ID,
  isDevMode,
  provideExperimentalZonelessChangeDetection,
} from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { authInterceptor } from './@core/interceptors/auth.interceptor';
import { errorInterceptor } from './@core/interceptors/error.interceptor';
import { NeverReuseStrategy } from './@core/util/never-reuse-strategy';
import { provideHammerGestures } from './@core/util/provide-hammer-gestures';
import { provide } from './@core/util/provider-builder';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('nl'),
    provideExperimentalZonelessChangeDetection(),
    provideAnimationsAsync(),
    provideHammerGestures(),
    provideRouter(routes, withComponentInputBinding()),
    provide(RouteReuseStrategy).useClass(NeverReuseStrategy),
    provideHttpClient(withInterceptors([errorInterceptor(), authInterceptor()])),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
