export type DiffPartKind = "same" | "added" | "removed";

export interface DiffPart {
  kind: DiffPartKind;
  value: string;
  oldLine?: number;
  newLine?: number;
}

export interface DiffStats {
  added: number;
  removed: number;
  same: number;
}

export interface DiffResult {
  parts: DiffPart[];
  stats: DiffStats;
}

export function diffLines(left: string, right: string, ignoreWhitespace: boolean): DiffResult {
  const leftLines = normalizeLines(left, ignoreWhitespace);
  const rightLines = normalizeLines(right, ignoreWhitespace);
  const rows = leftLines.length;
  const cols = rightLines.length;
  const dp = Array.from({ length: rows + 1 }, () => Array<number>(cols + 1).fill(0));

  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      dp[i][j] =
        leftLines[i].compare === rightLines[j].compare
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const parts: DiffPart[] = [];
  let i = 0;
  let j = 0;
  let oldLine = 1;
  let newLine = 1;

  while (i < rows && j < cols) {
    if (leftLines[i].compare === rightLines[j].compare) {
      parts.push({ kind: "same", value: leftLines[i].raw, oldLine, newLine });
      i++;
      j++;
      oldLine++;
      newLine++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      parts.push({ kind: "removed", value: leftLines[i].raw, oldLine });
      i++;
      oldLine++;
    } else {
      parts.push({ kind: "added", value: rightLines[j].raw, newLine });
      j++;
      newLine++;
    }
  }

  while (i < rows) {
    parts.push({ kind: "removed", value: leftLines[i].raw, oldLine });
    i++;
    oldLine++;
  }
  while (j < cols) {
    parts.push({ kind: "added", value: rightLines[j].raw, newLine });
    j++;
    newLine++;
  }

  return {
    parts,
    stats: {
      added: parts.filter((part) => part.kind === "added").length,
      removed: parts.filter((part) => part.kind === "removed").length,
      same: parts.filter((part) => part.kind === "same").length,
    },
  };
}

function normalizeLines(input: string, ignoreWhitespace: boolean) {
  const lines = input.length ? input.replace(/\r\n/g, "\n").split("\n") : [];
  return lines.map((raw) => ({
    raw,
    compare: ignoreWhitespace ? raw.trim().replace(/\s+/g, " ") : raw,
  }));
}

export const DIFF_LEFT_SAMPLE = `{
  "name": "DevKit",
  "version": 1,
  "tools": ["json", "yaml", "regex"]
}`;

export const DIFF_RIGHT_SAMPLE = `{
  "name": "DevKit",
  "version": 2,
  "tools": ["json", "yaml", "regex", "diff"],
  "localOnly": true
}`;
