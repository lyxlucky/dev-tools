const KEYWORDS = new Set([
  "select",
  "from",
  "where",
  "join",
  "left",
  "right",
  "inner",
  "outer",
  "on",
  "and",
  "or",
  "group",
  "order",
  "by",
  "having",
  "limit",
  "offset",
  "insert",
  "into",
  "values",
  "update",
  "set",
  "delete",
  "create",
  "table",
]);

const NEWLINE_BEFORE = new Set(["from", "where", "join", "left", "right", "inner", "outer", "group", "order", "having", "limit", "offset", "values", "set"]);

function tokenize(sql: string): string[] {
  return sql
    .replace(/([(),])/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

export function formatSql(input: string, uppercase = true): string {
  const tokens = tokenize(input);
  if (!tokens.length) return "";
  const out: string[] = [];
  let indent = 0;

  for (const raw of tokens) {
    const lower = raw.toLowerCase();
    const token = uppercase && KEYWORDS.has(lower) ? lower.toUpperCase() : raw;

    if (raw === ")") indent = Math.max(indent - 1, 0);
    if (NEWLINE_BEFORE.has(lower)) {
      out.push("\n" + "  ".repeat(indent) + token);
    } else if (raw === ",") {
      out.push(",\n" + "  ".repeat(indent));
    } else if (raw === "(") {
      out.push(" (");
      indent++;
    } else if (raw === ")") {
      out.push("\n" + "  ".repeat(indent) + ")");
    } else {
      out.push((out.length && !out[out.length - 1].endsWith("\n") ? " " : "") + token);
    }
  }

  return out.join("").replace(/\n\s*\n/g, "\n").trim();
}

export function minifySql(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

export const SQL_SAMPLE = "select u.id,u.name,count(o.id) as orders from users u left join orders o on o.user_id=u.id where u.active=true and o.created_at>'2026-01-01' group by u.id,u.name order by orders desc limit 20";
