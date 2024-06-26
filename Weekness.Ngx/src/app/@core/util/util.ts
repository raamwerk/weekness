import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import { HammerModule } from '@angular/platform-browser';

export function createRange(length: number, { start, inc } = { start: 0, inc: 1 }): number[] {
  return [...Array(length)].map((v, i) => start + inc * i);
}

export function provideHammerGestures(): EnvironmentProviders {
  return importProvidersFrom(HammerModule);
}
