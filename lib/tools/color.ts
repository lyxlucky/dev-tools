export interface ParsedColor {
  hex: string;
  rgb: string;
  hsl: string;
  alpha: number;
  contrastOnWhite: string;
  contrastOnBlack: string;
}

interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

function clamp(value: number, min = 0, max = 255): number {
  return Math.min(Math.max(value, min), max);
}

function toHexPart(value: number): string {
  return clamp(Math.round(value)).toString(16).padStart(2, "0");
}

function parseHex(input: string): Rgba | null {
  const raw = input.trim().replace(/^#/, "");
  if (![3, 4, 6, 8].includes(raw.length) || /[^0-9a-f]/i.test(raw)) return null;
  const full =
    raw.length <= 4
      ? raw
          .split("")
          .map((char) => char + char)
          .join("")
      : raw;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const a = full.length === 8 ? parseInt(full.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

function parseRgb(input: string): Rgba | null {
  const match = input
    .trim()
    .match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (!match) return null;
  return {
    r: clamp(Number(match[1])),
    g: clamp(Number(match[2])),
    b: clamp(Number(match[3])),
    a: match[4] === undefined ? 1 : clamp(Number(match[4]), 0, 1),
  };
}

function rgbToHsl({ r, g, b }: Rgba): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const lightness = (max + min) / 2;

  if (max === min) return [0, 0, lightness * 100];

  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let hue = 0;
  if (max === rn) hue = (gn - bn) / delta + (gn < bn ? 6 : 0);
  if (max === gn) hue = (bn - rn) / delta + 2;
  if (max === bn) hue = (rn - gn) / delta + 4;
  return [hue * 60, saturation * 100, lightness * 100];
}

function luminance({ r, g, b }: Rgba): number {
  const channel = (value: number) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Rgba, b: Rgba): string {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return `${ratio.toFixed(2)}:1`;
}

export function parseColor(input: string): ParsedColor | null {
  const rgba = parseHex(input) ?? parseRgb(input);
  if (!rgba) return null;
  const [h, s, l] = rgbToHsl(rgba);
  const hex = `#${toHexPart(rgba.r)}${toHexPart(rgba.g)}${toHexPart(rgba.b)}${
    rgba.a < 1 ? toHexPart(rgba.a * 255) : ""
  }`;
  return {
    hex,
    rgb:
      rgba.a < 1
        ? `rgba(${Math.round(rgba.r)}, ${Math.round(rgba.g)}, ${Math.round(rgba.b)}, ${Number(rgba.a.toFixed(3))})`
        : `rgb(${Math.round(rgba.r)}, ${Math.round(rgba.g)}, ${Math.round(rgba.b)})`,
    hsl:
      rgba.a < 1
        ? `hsla(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%, ${Number(rgba.a.toFixed(3))})`
        : `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`,
    alpha: rgba.a,
    contrastOnWhite: contrast(rgba, { r: 255, g: 255, b: 255, a: 1 }),
    contrastOnBlack: contrast(rgba, { r: 0, g: 0, b: 0, a: 1 }),
  };
}

export const COLOR_SAMPLE = "#b4dd1e";
