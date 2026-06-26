export type IdKind = "uuid" | "ulid";

const ENCODING = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

function encodeTime(time: number): string {
  let value = Math.floor(time);
  let out = "";
  for (let i = 0; i < 10; i++) {
    out = ENCODING[value % 32] + out;
    value = Math.floor(value / 32);
  }
  return out;
}

function encodeRandom(): string {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  let bits = 0;
  let buffer = 0;
  let out = "";

  for (const byte of bytes) {
    buffer = (buffer << 8) | byte;
    bits += 8;
    while (bits >= 5 && out.length < 16) {
      out += ENCODING[(buffer >> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (out.length < 16) {
    out += ENCODING[(buffer << (5 - bits)) & 31];
  }
  return out.padEnd(16, "0").slice(0, 16);
}

export function createId(kind: IdKind): string {
  if (kind === "uuid") return crypto.randomUUID();
  return `${encodeTime(Date.now())}${encodeRandom()}`;
}

export function createIds(kind: IdKind, count: number): string[] {
  const safeCount = Math.min(Math.max(Math.floor(count) || 1, 1), 200);
  return Array.from({ length: safeCount }, () => createId(kind));
}
