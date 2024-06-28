import { Type } from '@angular/core';

export function createRange(length: number, { start, inc } = { start: 0, inc: 1 }): number[] {
  return [...Array(length)].map((v, i) => start + inc * i);
}

export function instanceOf<T>(type: Type<T>): (value: unknown) => value is T {
  return (value): value is T => value instanceof type;
}
