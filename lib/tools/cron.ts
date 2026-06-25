import cronstrue from "cronstrue/i18n";
import parser from "cron-parser";

export interface CronDescription {
  ok: boolean;
  description?: string;
  error?: string;
}

/** 解释 Cron 表达式（纯函数、与当前时间无关，可安全用于 SSR）。 */
export function describeCron(expr: string): CronDescription {
  const e = expr.trim();
  if (!e) return { ok: true };
  try {
    return {
      ok: true,
      description: cronstrue.toString(e, {
        locale: "zh_CN",
        use24HourTimeFormat: true,
      }),
    };
  } catch (err) {
    return { ok: false, error: typeof err === "string" ? err : (err as Error).message };
  }
}

/** 计算接下来的执行时间，依赖“当前时间”，只应在客户端调用。 */
export function nextCronRuns(expr: string, count = 6): Date[] {
  const e = expr.trim();
  if (!e) return [];
  try {
    const interval = parser.parseExpression(e);
    const out: Date[] = [];
    for (let i = 0; i < count; i++) out.push(interval.next().toDate());
    return out;
  } catch {
    return [];
  }
}

export const CRON_PRESETS: { expr: string; label: string }[] = [
  { expr: "* * * * *", label: "每分钟" },
  { expr: "*/5 * * * *", label: "每 5 分钟" },
  { expr: "0 * * * *", label: "每小时" },
  { expr: "0 9 * * *", label: "每天 09:00" },
  { expr: "0 9 * * 1", label: "每周一 09:00" },
  { expr: "0 0 1 * *", label: "每月 1 号" },
];

export const CRON_FIELDS: { name: string; range: string }[] = [
  { name: "分钟", range: "0-59" },
  { name: "小时", range: "0-23" },
  { name: "日", range: "1-31" },
  { name: "月", range: "1-12" },
  { name: "星期", range: "0-7" },
];
