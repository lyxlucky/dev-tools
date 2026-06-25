export type UnixUnit = "auto" | "s" | "ms";

export function fromUnix(value: number, unit: UnixUnit): Date | null {
  if (!isFinite(value)) return null;
  let ms: number;
  if (unit === "s") ms = value * 1000;
  else if (unit === "ms") ms = value;
  else ms = Math.abs(value) >= 1e12 ? value : value * 1000;
  const d = new Date(ms);
  return isNaN(d.getTime()) ? null : d;
}

export function parseDateString(input: string): Date | null {
  const s = input.trim();
  if (!s) return null;
  if (/^-?\d+$/.test(s)) return fromUnix(Number(s), "auto");
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

export interface DateReps {
  local: string;
  utc: string;
  iso: string;
  sec: string;
  ms: string;
}

export function representations(d: Date): DateReps {
  return {
    local: d.toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }),
    utc: d.toUTCString(),
    iso: d.toISOString(),
    sec: Math.floor(d.getTime() / 1000).toString(),
    ms: d.getTime().toString(),
  };
}

export const TIMEZONE =
  typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";
