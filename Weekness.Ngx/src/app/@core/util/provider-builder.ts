import {
  AbstractType,
  ClassProvider,
  ExistingProvider,
  FactoryProvider,
  InjectionToken,
  Type,
  ValueProvider,
} from '@angular/core';

export class ProviderBuilder<T> {
  constructor(token: Type<T> | AbstractType<T> | InjectionToken<T>, multi?: false);
  constructor(token: Type<T> | AbstractType<T> | InjectionToken<T[]>, multi: true);
  constructor(
    public readonly token: Type<T> | AbstractType<T> | InjectionToken<T>,
    public readonly multi = false,
  ) { }

  useClass(type: Type<T>): ClassProvider {
    return { provide: this.token, useClass: type, multi: this.multi };
  }

  useExisting(otherToken: Type<T> | InjectionToken<T>): ExistingProvider {
    return { provide: this.token, useExisting: otherToken, multi: this.multi };
  }

  useFactory(factory: () => T): FactoryProvider {
    return { provide: this.token, useFactory: factory, multi: this.multi };
  }

  useValue(value: T): ValueProvider {
    return { provide: this.token, useValue: value, multi: this.multi };
  }
}

function _provide<T>(token: Type<T> | AbstractType<T> | InjectionToken<T>): ProviderBuilder<T> {
  return new ProviderBuilder(token);
}

function _provideMulti<T>(
  token: Type<T> | AbstractType<T> | InjectionToken<T[]>,
): ProviderBuilder<T> {
  return new ProviderBuilder(token, true);
}

export interface ProvideFunction {
  <T>(token: Type<T> | AbstractType<T> | InjectionToken<T>): ProviderBuilder<T>;
  multi: {
    <T>(token: Type<T> | AbstractType<T> | InjectionToken<T[]>): ProviderBuilder<T>;
  };
}

export const provide = _provide as ProvideFunction;
provide.multi = _provideMulti;
