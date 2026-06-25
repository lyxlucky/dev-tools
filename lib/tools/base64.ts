export function encodeBase64(text: string): string {
  if (!text) return "";
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export interface Base64Result {
  ok: boolean;
  output: string;
  error?: string;
}

export function decodeBase64(b64: string): Base64Result {
  const trimmed = b64.trim();
  if (!trimmed) return { ok: true, output: "" };
  try {
    const binary = atob(trimmed.replace(/\s+/g, ""));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return { ok: true, output: new TextDecoder("utf-8").decode(bytes) };
  } catch {
    return { ok: false, output: "", error: "不是有效的 Base64 字符串" };
  }
}

export const BASE64_TEXT_SAMPLE = "DevKit 让开发更顺手 🚀";
export const BASE64_DECODE_SAMPLE = "SGVsbG8sIERldktpdCEg5L2g5aW9";
