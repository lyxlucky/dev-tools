"use client";

import * as React from "react";

import { decodeJwt, TIME_CLAIMS, JWT_SAMPLE } from "@/lib/tools/jwt";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { StatusBadge, Callout } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

function fmtUnix(sec: number): string {
  return new Date(sec * 1000).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function relative(targetMs: number, nowMs: number): string {
  const diff = targetMs - nowMs;
  const abs = Math.abs(diff);
  const sec = 1000,
    min = 60 * sec,
    hr = 60 * min,
    day = 24 * hr;
  let v: string;
  if (abs < min) v = `${Math.round(abs / sec)} 秒`;
  else if (abs < hr) v = `${Math.round(abs / min)} 分钟`;
  else if (abs < day) v = `${Math.round(abs / hr)} 小时`;
  else v = `${Math.round(abs / day)} 天`;
  return diff >= 0 ? `${v}后` : `${v}前`;
}

const SEG_COLOR = ["text-accent", "text-warning", "text-faint"];
const SEG_NAME = ["Header", "Payload", "Signature"];

export default function JwtDecoder() {
  const [input, setInput] = useLocalStorageState("devkit:tool-state:jwt", "");
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => setNow(Date.now()), []);

  const result = React.useMemo(() => decodeJwt(input), [input]);
  const hasInput = input.trim().length > 0;
  const payload = result.payload ?? {};

  return (
    <div className="space-y-4">
      <Panel className="h-[clamp(120px,18vh,180px)]">
        <PanelHeader label="JWT">
          <Button size="sm" variant="ghost" onClick={() => setInput(JWT_SAMPLE)}>
            {zh.common.sample}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setInput("")}
            disabled={!hasInput}
          >
            {zh.common.clear}
          </Button>
        </PanelHeader>
        <CodeTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="粘贴 JWT…  xxxxx.yyyyy.zzzzz"
          className="break-all"
        />
      </Panel>

      {hasInput && !result.ok && (
        <Callout title="无法解码 JWT">{result.error}</Callout>
      )}

      {result.ok && result.parts && (
        <>
          {/* 三段着色 */}
          <div className="rounded-xl border border-border bg-surface p-4">
            <div className="break-all font-mono text-[13px] leading-relaxed">
              <span className={SEG_COLOR[0]}>{result.parts.header}</span>
              <span className="text-faint">.</span>
              <span className={SEG_COLOR[1]}>{result.parts.payload}</span>
              {result.parts.signature && (
                <>
                  <span className="text-faint">.</span>
                  <span className={SEG_COLOR[2]}>{result.parts.signature}</span>
                </>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-4 border-t border-border pt-3">
              {SEG_NAME.map((name, i) => (
                <span key={name} className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <span
                    className={`size-2 rounded-full ${
                      i === 0 ? "bg-accent" : i === 1 ? "bg-warning" : "bg-faint"
                    }`}
                  />
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Header / Payload */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Panel className="h-[clamp(220px,34vh,400px)]">
              <PanelHeader label="Header">
                <CopyButton value={JSON.stringify(result.header, null, 2)} />
              </PanelHeader>
              <CodeOutput value={JSON.stringify(result.header, null, 2)} />
            </Panel>
            <Panel className="h-[clamp(220px,34vh,400px)]">
              <PanelHeader label="Payload">
                <CopyButton value={JSON.stringify(result.payload, null, 2)} />
              </PanelHeader>
              <CodeOutput value={JSON.stringify(result.payload, null, 2)} />
            </Panel>
          </div>

          {/* 时间声明 */}
          {TIME_CLAIMS.some((c) => typeof payload[c.key] === "number") && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TIME_CLAIMS.map((c) => {
                const val = payload[c.key];
                if (typeof val !== "number") return null;
                const ms = val * 1000;
                const expired = c.key === "exp" && now !== null && ms < now;
                const notYet = c.key === "nbf" && now !== null && ms > now;
                return (
                  <div
                    key={c.key}
                    className="rounded-xl border border-border bg-surface p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-faint">
                        {c.label}
                      </span>
                      {c.key === "exp" && now !== null && (
                        <StatusBadge tone={expired ? "invalid" : "valid"} icon={false}>
                          {expired ? "已过期" : "有效"}
                        </StatusBadge>
                      )}
                      {c.key === "nbf" && notYet && (
                        <StatusBadge tone="warning" icon={false}>
                          未生效
                        </StatusBadge>
                      )}
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-fg">{fmtUnix(val)}</div>
                    {now !== null && (
                      <div className="mt-0.5 text-xs text-muted">{relative(ms, now)}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {!hasInput && (
        <p className="px-1 text-sm text-faint">{zh.common.emptyInput}</p>
      )}
    </div>
  );
}
