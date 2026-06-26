"use client";

import * as React from "react";
import { CalendarClock, ArrowRight } from "lucide-react";

import {
  describeCron,
  nextCronRuns,
  CRON_PRESETS,
  CRON_FIELDS,
} from "@/lib/tools/cron";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { StatusBadge, Callout } from "@/components/ui/feedback";
import { cn } from "@/lib/utils";

function fmt(d: Date): string {
  return d.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export default function CronTool() {
  const [expr, setExpr] = useLocalStorageState("devkit:tool-state:cron", "");
  const [runs, setRuns] = React.useState<Date[]>([]);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const desc = React.useMemo(() => describeCron(expr), [expr]);

  // 接下来的执行时间依赖当前时间，仅在客户端计算
  React.useEffect(() => {
    if (!mounted) return;
    setRuns(desc.ok ? nextCronRuns(expr, 6) : []);
  }, [expr, desc.ok, mounted]);

  const hasExpr = expr.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* 表达式输入 */}
      <div className="space-y-2.5">
        <div
          className={cn(
            "flex h-12 items-center gap-2 rounded-lg border bg-surface px-3.5 transition-colors focus-within:border-border-strong",
            !hasExpr || desc.ok ? "border-border" : "border-danger/40",
          )}
        >
          <CalendarClock className="size-4 shrink-0 text-faint" />
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder="输入 Cron 表达式，例如 0 9 * * 1"
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-[15px] text-fg placeholder:text-faint focus:outline-none"
          />
          {hasExpr &&
            (desc.ok ? (
              <StatusBadge tone="valid">有效</StatusBadge>
            ) : (
              <StatusBadge tone="invalid">无效</StatusBadge>
            ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CRON_PRESETS.map((p) => (
            <button
              key={p.expr}
              type="button"
              onClick={() => setExpr(p.expr)}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <span className="font-mono text-faint">{p.expr}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {desc.error && <Callout title="Cron 表达式错误">{desc.error}</Callout>}

      {/* 中文解释 */}
      {desc.description && (
        <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent-soft p-4">
          <ArrowRight className="mt-0.5 size-4 shrink-0 text-accent" />
          <p className="text-[15px] font-medium leading-relaxed text-fg">
            {desc.description}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 接下来的执行时间 */}
        <Panel>
          <PanelHeader label="接下来 6 次" />
          <div className="divide-y divide-border">
            {desc.ok && runs.length > 0 ? (
              runs.map((d, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 font-mono text-[13px]"
                >
                  <span className="w-5 shrink-0 text-faint">{i + 1}</span>
                  <span className="text-fg">{fmt(d)}</span>
                </div>
              ))
            ) : (
              <div className="px-4 py-10 text-center text-sm text-faint">
                {hasExpr ? "无法计算执行时间" : "输入表达式后显示"}
              </div>
            )}
          </div>
        </Panel>

        {/* 字段说明 */}
        <Panel>
          <PanelHeader label="字段说明" />
          <div className="p-4">
            <div className="flex items-center gap-2 font-mono text-sm">
              {CRON_FIELDS.map((f, i) => (
                <React.Fragment key={f.name}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex size-9 items-center justify-center rounded-md border border-border bg-surface-2 text-faint">
                      *
                    </span>
                    <span className="text-[11px] text-muted">{f.name}</span>
                  </div>
                  {i < CRON_FIELDS.length - 1 && (
                    <span className="self-start pt-2.5 text-faint">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <ul className="mt-4 space-y-1.5 text-xs text-muted">
              {CRON_FIELDS.map((f) => (
                <li key={f.name} className="flex justify-between">
                  <span>{f.name}</span>
                  <span className="font-mono text-faint">{f.range}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </div>
  );
}
