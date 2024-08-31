import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  isDevMode,
  LOCALE_ID,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  getAnalytics,
  provideAnalytics,
  ScreenTrackingService,
  UserTrackingService,
} from '@angular/fire/analytics';
import { FirebaseApp, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import {
  initializeAppCheck,
  provideAppCheck,
  ReCaptchaEnterpriseProvider,
} from '@angular/fire/app-check';
import { Auth, getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { ColorModeManager } from './@core/helpers/color-mode-manager';
import { provide } from './@core/util/provider-builder';
import { provideAppInitializer } from './@core/util/util';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('nl'),
    // provideExperimentalZonelessChangeDetection(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimationsAsync(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'w33kn3ss',
        appId: '1:322364642062:web:eb081e7dfb77be5eb57d5f',
        storageBucket: 'w33kn3ss.appspot.com',
        apiKey: 'AIzaSyC70Z1JNJHDIx60bRwOirMe30cbDk-LhgM',
        authDomain: 'w33kn3ss.firebaseapp.com',
        messagingSenderId: '322364642062',
        measurementId: 'G-942B57S1Y7',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideAppCheck(() => {
      if (isDevMode()) (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
      return initializeAppCheck(inject(FirebaseApp), {
        provider: new ReCaptchaEnterpriseProvider('6Lc9DjMqAAAAAPsr0uGn9O8Tyy-gMzsmhsvQmU4a'),
        isTokenAutoRefreshEnabled: true,
      });
    }),
    provideAnalytics(() => getAnalytics()),
    ScreenTrackingService,
    UserTrackingService,
    provideAppInitializer(() => inject(Auth).authStateReady()),
    provideAppInitializer(() => void inject(ColorModeManager)),
  ],
};
