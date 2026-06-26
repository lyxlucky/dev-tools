"use client";

import * as React from "react";
import { Clock } from "lucide-react";

import {
  parseDateString,
  representations,
  TIMEZONE,
  type UnixUnit,
} from "@/lib/tools/timestamp";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/feedback";
import { cn } from "@/lib/utils";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-0">
      <span className="shrink-0 text-[13px] text-muted">{label}</span>
      <div className="flex min-w-0 items-center gap-1">
        <span className="truncate font-mono text-[13px] text-fg">{value}</span>
        <CopyButton value={value} label="" className="px-1.5" />
      </div>
    </div>
  );
}

export default function TimestampTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:timestamp", {
    input: "",
    unit: "auto" as UnixUnit,
  });
  const [now, setNow] = React.useState<number | null>(null);

  React.useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const isNumeric = /^-?\d+$/.test(state.input.trim());

  const date = React.useMemo(() => {
    const s = state.input.trim();
    if (!s) return null;
    if (isNumeric) {
      const n = Number(s);
      const ms =
        state.unit === "s" ? n * 1000 : state.unit === "ms" ? n : Math.abs(n) >= 1e12 ? n : n * 1000;
      const d = new Date(ms);
      return isNaN(d.getTime()) ? null : d;
    }
    return parseDateString(s);
  }, [state.input, state.unit, isNumeric]);

  const reps = date ? representations(date) : null;
  const hasInput = state.input.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* 当前时间 */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent">
            <Clock className="size-4" />
          </span>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-faint">当前时间</div>
            <div className="font-mono text-sm text-fg">
              {now !== null ? new Date(now).toLocaleString("zh-CN", { hour12: false }) : "—"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs">
            <span className="text-faint">秒 </span>
            <span className="text-fg">{now !== null ? Math.floor(now / 1000) : "—"}</span>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              now !== null && setState((current) => ({ ...current, unit: "ms", input: String(now) }))
            }
          >
            用作输入
          </Button>
        </div>
      </div>

      {/* 输入 */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="flex h-12 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3.5 transition-colors focus-within:border-border-strong">
          <input
            value={state.input}
            onChange={(e) => setState((current) => ({ ...current, input: e.target.value }))}
            spellCheck={false}
            autoComplete="off"
            placeholder="输入时间戳（如 1716239022）或日期（如 2024-05-20 18:30）"
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-sm text-fg placeholder:text-faint focus:outline-none"
          />
          {hasInput && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setState((current) => ({ ...current, input: "" }))}
            >
              清空
            </Button>
          )}
        </div>
        <Segmented
          options={[
            { label: "自动", value: "auto" },
            { label: "秒", value: "s" },
            { label: "毫秒", value: "ms" },
          ]}
          value={state.unit}
          onChange={(unit) => setState((current) => ({ ...current, unit }))}
          className={cn(!isNumeric && "pointer-events-none opacity-40")}
        />
      </div>

      {/* 输出 */}
      {hasInput && !date && (
        <Callout title="无法识别">
          请输入有效的 Unix 时间戳，或可被解析的日期字符串（如 ISO 8601）。
        </Callout>
      )}

      {reps && (
        <Panel>
          <PanelHeader label={`各种表示 · ${TIMEZONE}`} />
          <div>
            <Row label="本地时间" value={reps.local} />
            <Row label="UTC" value={reps.utc} />
            <Row label="ISO 8601" value={reps.iso} />
            <Row label="Unix 秒" value={reps.sec} />
            <Row label="Unix 毫秒" value={reps.ms} />
          </div>
        </Panel>
      )}

      {!hasInput && (
        <p className="px-1 text-sm text-faint">
          输入时间戳或日期开始转换，所有计算都在本地完成。
        </p>
      )}
    </div>
  );
}
