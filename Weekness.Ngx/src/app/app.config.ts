import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, LOCALE_ID, isDevMode, provideZoneChangeDetection } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { authInterceptor } from './@core/interceptors/auth.interceptor';
import { errorInterceptor } from './@core/interceptors/error.interceptor';
import { provideHammerGestures } from './@core/util/provide-hammer-gestures';
import { provide } from './@core/util/provider-builder';
import { ReuseOnSamePathStrategy } from './@core/util/reuse-on-same-path.strategy';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('nl'),
    // provideExperimentalZonelessChangeDetection(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimationsAsync(),
    provideHammerGestures(),
    provideRouter(routes, withComponentInputBinding()),
    provide(RouteReuseStrategy).useClass(ReuseOnSamePathStrategy),
    provideHttpClient(withInterceptors([errorInterceptor(), authInterceptor()])),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
