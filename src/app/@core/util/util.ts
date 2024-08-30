import { Type } from '@angular/core';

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
