import base from 'base-x';

const args = process.argv.slice(2);
const count = Number.parseInt(args[0]);
if (Number.isNaN(count)) throw new Error('First arg must be int');

const base62 = base('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz');
const uuids = [...Array(count)].map(() => crypto.randomUUID());

console.table(uuids.map(uuid => ({ uuid, base62: encodeUuid(uuid) })));

function encodeUuid(uuid: string): string {
  const bytes = new Uint8Array(
    uuid
      .split('-')
      .map(hex => hex.match(/.{1,2}/g)!.map(byte => Number.parseInt(byte, 16)))
      .flat(),
  );
  return base62.encode(bytes);
}
