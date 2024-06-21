export function createRange(length: number, { start, inc } = { start: 0, inc: 1 }): number[] {
  return [...Array(length)].map((v, i) => start + inc * i);
}
