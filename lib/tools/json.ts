export interface JsonResult {
  ok: boolean;
  output: string;
  error?: { message: string; line?: number; column?: number };
}

function locate(message: string, src: string): { line?: number; column?: number } {
  const lc = message.match(/line (\d+) column (\d+)/i);
  if (lc) return { line: Number(lc[1]), column: Number(lc[2]) };
  const m = message.match(/position (\d+)/i);
  if (m) {
    const pos = Number(m[1]);
    let line = 1;
    let column = 1;
    for (let i = 0; i < pos && i < src.length; i++) {
      if (src[i] === "\n") {
        line++;
        column = 1;
      } else {
        column++;
      }
    }
    return { line, column };
  }
  return {};
}

export function processJson(
  input: string,
  mode: "format" | "minify",
  indent: number | string = 2,
): JsonResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: true, output: "" };
  try {
    const parsed = JSON.parse(trimmed);
    const output =
      mode === "minify"
        ? JSON.stringify(parsed)
        : JSON.stringify(parsed, null, indent);
    return { ok: true, output };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return { ok: false, output: "", error: { message, ...locate(message, trimmed) } };
  }
}

export const JSON_SAMPLE = `{
  "name": "DevKit",
  "version": 1,
  "clientSide": true,
  "tools": ["json", "yaml", "regex", "cron"],
  "meta": { "stars": 42, "license": null }
}`;
