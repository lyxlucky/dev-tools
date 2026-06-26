export interface JsonPathResult {
  ok: boolean;
  output: string;
  error?: string;
}

type Segment = string | number;

function parsePath(path: string): Segment[] {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "$") return [];
  const source = trimmed.startsWith("$.") ? trimmed.slice(2) : trimmed.startsWith("$") ? trimmed.slice(1) : trimmed;
  const segments: Segment[] = [];
  const re = /([^.[\]]+)|\[(\d+|"[^"]+"|'[^']+')\]/g;
  let match: RegExpExecArray | null;

  while ((match = re.exec(source))) {
    if (match[1]) segments.push(match[1]);
    if (match[2]) {
      const raw = match[2];
      if (/^\d+$/.test(raw)) segments.push(Number(raw));
      else segments.push(raw.slice(1, -1));
    }
  }
  return segments;
}

export function queryJsonPath(input: string, path: string): JsonPathResult {
  if (!input.trim()) return { ok: true, output: "" };
  try {
    let value: unknown = JSON.parse(input);
    for (const segment of parsePath(path)) {
      if (value === null || value === undefined) {
        return { ok: false, output: "", error: `路径 ${String(segment)} 不存在` };
      }
      value = (value as Record<string, unknown> | unknown[])[segment as never];
    }
    return { ok: true, output: JSON.stringify(value, null, 2) };
  } catch (error) {
    return {
      ok: false,
      output: "",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export const JSON_PATH_SAMPLE = `{
  "user": {
    "name": "Ada",
    "roles": ["admin", "editor"],
    "profile": { "timezone": "Asia/Shanghai" }
  }
}`;
