function b64urlDecode(seg: string): string {
  const pad = seg.length % 4 === 0 ? "" : "=".repeat(4 - (seg.length % 4));
  const b64 = seg.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const binary = atob(b64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder("utf-8").decode(bytes);
}

export interface JwtResult {
  ok: boolean;
  header?: Record<string, unknown>;
  payload?: Record<string, unknown>;
  parts?: { header: string; payload: string; signature: string };
  error?: string;
}

export function decodeJwt(token: string): JwtResult {
  const t = token.trim();
  if (!t) return { ok: true };

  const segs = t.split(".");
  if (segs.length < 2) {
    return { ok: false, error: "JWT 应由 . 分隔的 Header、Payload（、Signature）组成" };
  }
  try {
    const header = JSON.parse(b64urlDecode(segs[0]));
    const payload = JSON.parse(b64urlDecode(segs[1]));
    return {
      ok: true,
      header,
      payload,
      parts: { header: segs[0], payload: segs[1], signature: segs[2] ?? "" },
    };
  } catch {
    return { ok: false, error: "无法解析：某一段不是合法的 Base64URL 编码的 JSON" };
  }
}

export const TIME_CLAIMS: { key: string; label: string }[] = [
  { key: "iat", label: "签发时间 · iat" },
  { key: "nbf", label: "生效时间 · nbf" },
  { key: "exp", label: "过期时间 · exp" },
];

export const JWT_SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
