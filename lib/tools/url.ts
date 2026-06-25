export interface UrlDecodeResult {
  ok: boolean;
  output: string;
  error?: string;
}

export function encodeUrl(text: string): string {
  if (!text) return "";
  return encodeURIComponent(text);
}

export function decodeUrl(text: string): UrlDecodeResult {
  if (!text.trim()) return { ok: true, output: "" };
  try {
    return { ok: true, output: decodeURIComponent(text.replace(/\+/g, " ")) };
  } catch {
    return { ok: false, output: "", error: "无法解码（包含非法的百分号转义）" };
  }
}

export interface QueryParam {
  key: string;
  value: string;
}

export function parseQuery(input: string): QueryParam[] {
  let qs = input.trim();
  if (!qs) return [];
  const q = qs.indexOf("?");
  if (q >= 0) qs = qs.slice(q + 1);
  const hash = qs.indexOf("#");
  if (hash >= 0) qs = qs.slice(0, hash);
  const params = new URLSearchParams(qs);
  const out: QueryParam[] = [];
  params.forEach((value, key) => out.push({ key, value }));
  return out;
}

export const URL_ENCODE_SAMPLE = "https://example.com/搜索?q=开发者 工具&page=1";
export const URL_QUERY_SAMPLE =
  "https://api.example.com/v1/search?q=devkit&tags=json,yaml&page=2&safe=true";
