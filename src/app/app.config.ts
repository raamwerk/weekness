import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  ApplicationConfig,
  EnvironmentProviders,
  inject,
  isDevMode,
  LOCALE_ID,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import {
  getAnalytics,
  provideAnalytics,
  ScreenTrackingService,
  UserTrackingService,
} from '@angular/fire/analytics';
import { FirebaseApp, FirebaseOptions, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import {
  initializeAppCheck,
  provideAppCheck,
  ReCaptchaEnterpriseProvider,
} from '@angular/fire/app-check';
import { Auth, connectAuthEmulator, getAuth, provideAuth } from '@angular/fire/auth';
import { connectFirestoreEmulator, getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { ColorModeManager } from './@core/helpers/color-mode-manager';
import { provide } from './@core/util/provider-builder';
import { routes } from './app.routes';

const firebaseOptions: FirebaseOptions = {
  projectId: 'w33kn3ss',
  appId: '1:322364642062:web:eb081e7dfb77be5eb57d5f',
  storageBucket: 'w33kn3ss.appspot.com',
  apiKey: 'AIzaSyC70Z1JNJHDIx60bRwOirMe30cbDk-LhgM',
  authDomain: 'w33kn3ss.firebaseapp.com',
  messagingSenderId: '322364642062',
  measurementId: 'G-942B57S1Y7',
};

export const appConfig: ApplicationConfig = {
  providers: [
    provide(LOCALE_ID).useValue('nl'),
    provideAnimationsAsync(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withXhr()),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    USE_FIREBASE_EMULATORS ? provideFirebaseEmulators() : provideFirebase(),
    provideAppInitializer(() => inject(Auth).authStateReady()),
    provideAppInitializer(() => void inject(ColorModeManager)),
  ],
};

function provideFirebase(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideFirebaseApp(() => initializeApp(firebaseOptions)),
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
  ]);
}

/**
 * Local Firebase emulators (`pnpm start:emulators`), without App Check and Analytics.
 * The `demo-` project ID keeps the SDK from ever reaching a real Firebase project.
 */
function provideFirebaseEmulators(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideFirebaseApp(() => initializeApp({ projectId: 'demo-weekness', apiKey: 'demo-key' })),
    provideAuth(() => {
      const auth = getAuth();
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      return auth;
    }),
    provideFirestore(() => {
      const firestore = getFirestore();
      connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
      return firestore;
    }),
  ]);
}
