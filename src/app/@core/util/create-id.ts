import { base62 } from './base';

export function createId(): string {
  const bytes = crypto
    .randomUUID()
    .split('-')
    .map(hex => hex.match(/.{1,2}/g)!.map(byte => Number.parseInt(byte, 16)))
    .flat();
  return base62.encode(new Uint8Array(bytes));
}
