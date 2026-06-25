export interface RegexMatch {
  index: number;
  match: string;
  groups: (string | undefined)[];
  named: Record<string, string | undefined>;
}

export interface RegexResult {
  ok: boolean;
  error?: string;
  matches: RegexMatch[];
}

function toMatch(m: RegExpExecArray): RegexMatch {
  const [full, ...groups] = m;
  return {
    index: m.index,
    match: full,
    groups,
    named: m.groups ? { ...m.groups } : {},
  };
}

export function runRegex(pattern: string, flags: string, text: string): RegexResult {
  if (!pattern) return { ok: true, matches: [] };

  let re: RegExp;
  try {
    re = new RegExp(pattern, flags);
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e), matches: [] };
  }

  if (!text) return { ok: true, matches: [] };

  const matches: RegexMatch[] = [];
  const iterative = flags.includes("g") || flags.includes("y");

  if (iterative) {
    let m: RegExpExecArray | null;
    let guard = 0;
    while ((m = re.exec(text)) !== null) {
      matches.push(toMatch(m));
      if (m.index === re.lastIndex) re.lastIndex++; // 防止零宽匹配死循环
      if (++guard > 20000) break;
    }
  } else {
    const m = re.exec(text);
    if (m) matches.push(toMatch(m));
  }

  return { ok: true, matches };
}

export const REGEX_FLAGS: { flag: string; label: string }[] = [
  { flag: "g", label: "全局" },
  { flag: "i", label: "忽略大小写" },
  { flag: "m", label: "多行" },
  { flag: "s", label: "单行(.匹配换行)" },
  { flag: "u", label: "Unicode" },
  { flag: "y", label: "粘连" },
];

export const REGEX_CHEATSHEET: { token: string; desc: string }[] = [
  { token: "\\d", desc: "数字 0-9" },
  { token: "\\w", desc: "字母/数字/_" },
  { token: "\\s", desc: "空白字符" },
  { token: ".", desc: "任意字符" },
  { token: "^ $", desc: "行首 / 行尾" },
  { token: "*  +  ?", desc: "0+ / 1+ / 0或1" },
  { token: "{n,m}", desc: "n 到 m 次" },
  { token: "(…)", desc: "捕获分组" },
  { token: "(?<n>…)", desc: "命名分组" },
  { token: "[abc]", desc: "字符集" },
  { token: "a|b", desc: "或" },
  { token: "\\b", desc: "单词边界" },
];

export const REGEX_SAMPLE = {
  pattern: "(\\w+)@(\\w+\\.\\w+)",
  flags: "g",
  text: "联系 alice@example.com 或 bob@dev.io 获取支持。",
};
