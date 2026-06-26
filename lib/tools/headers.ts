export interface HeaderRow {
  key: string;
  value: string;
  note: string;
}

const NOTES: Record<string, string> = {
  "cache-control": "缓存策略",
  "content-type": "响应内容类型",
  "content-length": "响应体大小",
  "access-control-allow-origin": "CORS 允许来源",
  "access-control-allow-methods": "CORS 允许方法",
  "access-control-allow-headers": "CORS 允许请求头",
  "strict-transport-security": "强制 HTTPS",
  "content-security-policy": "内容安全策略",
  "x-frame-options": "点击劫持防护",
  "set-cookie": "写入 Cookie",
  cookie: "请求 Cookie",
  authorization: "认证信息",
  etag: "缓存验证标识",
};

export function parseHeaders(input: string): HeaderRow[] {
  const rows: HeaderRow[] = [];
  for (const raw of input.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line || /^HTTP\/|^[A-Z]+\s+https?:\/\//.test(line)) continue;
    const idx = line.indexOf(":");
    if (idx <= 0) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    rows.push({ key, value, note: NOTES[key.toLowerCase()] ?? "" });
  }
  return rows;
}

export function headersToObject(rows: HeaderRow[]): string {
  return JSON.stringify(
    Object.fromEntries(rows.map((row) => [row.key, row.value])),
    null,
    2,
  );
}

export const HEADERS_SAMPLE = `HTTP/2 200
content-type: application/json; charset=utf-8
cache-control: public, max-age=3600
access-control-allow-origin: *
strict-transport-security: max-age=31536000
x-frame-options: DENY`;
