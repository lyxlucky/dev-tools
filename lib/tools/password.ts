export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const SETS = {
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  numbers: "23456789",
  symbols: "!@#$%^&*_-+=?",
};

export function generatePassword(options: PasswordOptions): string {
  const pools = [
    options.uppercase ? SETS.uppercase : "",
    options.lowercase ? SETS.lowercase : "",
    options.numbers ? SETS.numbers : "",
    options.symbols ? SETS.symbols : "",
  ].filter(Boolean);
  const pool = pools.join("");
  if (!pool) return "";

  const bytes = new Uint32Array(Math.max(options.length, pools.length));
  crypto.getRandomValues(bytes);
  const chars = pools.map((set, index) => set[bytes[index] % set.length]);
  for (let i = chars.length; i < options.length; i++) {
    chars.push(pool[bytes[i] % pool.length]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = bytes[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}

export function estimateEntropy(options: PasswordOptions): number {
  const size =
    (options.uppercase ? SETS.uppercase.length : 0) +
    (options.lowercase ? SETS.lowercase.length : 0) +
    (options.numbers ? SETS.numbers.length : 0) +
    (options.symbols ? SETS.symbols.length : 0);
  if (!size) return 0;
  return Math.round(options.length * Math.log2(size));
}
