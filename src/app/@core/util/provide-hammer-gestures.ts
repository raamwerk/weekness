import { EnvironmentProviders, importProvidersFrom, makeEnvironmentProviders } from '@angular/core';
import { HAMMER_LOADER, HammerModule } from '@angular/platform-browser';
import { provide } from './provider-builder';

/**
 * We are currently not using this, but we'll keep it around for now.
 */
export function provideHammerGestures(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(HammerModule),
    provide(HAMMER_LOADER).useValue(() => import('hammerjs').then()),
  ]);
}
