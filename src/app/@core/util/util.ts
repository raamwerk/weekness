import {
  APP_INITIALIZER,
  EnvironmentProviders,
  inject,
  InjectionToken,
  Injector,
  makeEnvironmentProviders,
  runInInjectionContext,
  Type,
} from '@angular/core';
import {
  collection,
  CollectionReference,
  DocumentData,
  Firestore,
  FirestoreDataConverter,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface CreateRangeOptions {
  start?: number;
  inc?: number;
}

export function createRange(
  length: number,
  options: { start?: number; inc?: number } = {},
): number[] {
  const start = options.start ?? 0;
  const inc = options.inc ?? 1;
  return [...Array(length)].map((v, i) => start + inc * i);
}

export function instanceOf<T>(type: Type<T>): (value: unknown) => value is T {
  return (value): value is T => value instanceof type;
}

export function $with<T, R>(value: T, action: (value: T) => R): R {
  return action(value);
}

export function provideAppInitializer(
  initializer: () => Observable<unknown> | Promise<unknown> | void,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const injector = inject(Injector);
        return () => runInInjectionContext(injector, initializer);
      },
    },
  ]);
}

export function createInjectableCollection<AppModelType, DbModelType extends DocumentData>(
  name: string,
  converterType: Type<FirestoreDataConverter<AppModelType, DbModelType>>,
): InjectionToken<CollectionReference<AppModelType, DbModelType>> {
  return new InjectionToken(`InjectableCollection[${name}]`, {
    providedIn: 'root',
    factory: () => {
      const firestore = inject(Firestore);
      const converter = inject(converterType);
      return collection(firestore, name).withConverter(converter);
    },
  });
}
