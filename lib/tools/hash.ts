export type HashAlgorithm = "MD5" | "SHA-1" | "SHA-256" | "SHA-512";

export interface HashResult {
  ok: boolean;
  output: string;
  error?: string;
}

const ROTATE = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
const SHIFT = Array.from({ length: 64 }, (_, i) => ROTATE[Math.floor(i / 16) * 4 + (i % 4)]);
const TABLE = Array.from({ length: 64 }, (_, i) =>
  Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0,
);

function leftRotate(value: number, shift: number): number {
  return ((value << shift) | (value >>> (32 - shift))) >>> 0;
}

function md5(input: string): string {
  const bytes = Array.from(new TextEncoder().encode(input));
  const bitLength = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 0; i < 8; i++) bytes.push(Math.floor(bitLength / 2 ** (8 * i)) & 0xff);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  for (let offset = 0; offset < bytes.length; offset += 64) {
    const m = Array.from({ length: 16 }, (_, i) => {
      const j = offset + i * 4;
      return (bytes[j] | (bytes[j + 1] << 8) | (bytes[j + 2] << 16) | (bytes[j + 3] << 24)) >>> 0;
    });

    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;

    for (let i = 0; i < 64; i++) {
      let f: number;
      let g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }

      const tmp = d;
      d = c;
      c = b;
      b = (b + leftRotate((a + f + TABLE[i] + m[g]) >>> 0, SHIFT[i])) >>> 0;
      a = tmp;
    }

    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }

  return [a0, b0, c0, d0]
    .map((n) =>
      [0, 8, 16, 24]
        .map((shift) => ((n >>> shift) & 0xff).toString(16).padStart(2, "0"))
        .join(""),
    )
    .join("");
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function digestText(input: string, algorithm: HashAlgorithm): Promise<HashResult> {
  if (algorithm === "MD5") return { ok: true, output: md5(input) };
  try {
    const bytes = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest(algorithm, bytes);
    return { ok: true, output: toHex(digest) };
  } catch {
    return { ok: false, output: "", error: "当前浏览器不支持该摘要算法" };
  }
}

export async function hmacSha256(input: string, secret: string): Promise<HashResult> {
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    );
    const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(input));
    return { ok: true, output: toHex(signature) };
  } catch {
    return { ok: false, output: "", error: "无法计算 HMAC-SHA256" };
  }
}

export const HASH_SAMPLE = "DevKit local-first developer tools";
