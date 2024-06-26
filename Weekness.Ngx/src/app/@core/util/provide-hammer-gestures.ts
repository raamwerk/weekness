import { EnvironmentProviders, importProvidersFrom, makeEnvironmentProviders } from '@angular/core';
import { HAMMER_LOADER, HammerModule } from '@angular/platform-browser';
import { provide } from './provider-builder';

export function provideHammerGestures(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(HammerModule),
    provide(HAMMER_LOADER).useValue(() => import('hammerjs').then()),
  ]);
}
