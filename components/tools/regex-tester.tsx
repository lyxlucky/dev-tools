"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import {
  runRegex,
  REGEX_FLAGS,
  REGEX_CHEATSHEET,
  REGEX_SAMPLE,
  type RegexMatch,
} from "@/lib/tools/regex";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { StatusBadge, Callout } from "@/components/ui/feedback";
import { cn } from "@/lib/utils";
import { zh } from "@/lib/i18n/zh";

const PANEL_H = "h-[clamp(260px,40vh,460px)]";

function Highlighted({ text, matches }: { text: string; matches: RegexMatch[] }) {
  if (!text) return <span className="text-faint">在左侧输入测试文本…</span>;
  if (!matches.length) return <span className="text-muted">{text}</span>;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  matches.forEach((m, i) => {
    const end = m.index + m.match.length;
    if (m.index > cursor) parts.push(<span key={`t${i}`}>{text.slice(cursor, m.index)}</span>);
    if (end > m.index) {
      parts.push(
        <mark
          key={`m${i}`}
          className="rounded-[3px] bg-accent/25 px-px text-fg ring-1 ring-inset ring-accent/40"
        >
          {text.slice(m.index, end)}
        </mark>,
      );
    } else {
      parts.push(<span key={`z${i}`} className="border-l border-accent" />);
    }
    cursor = Math.max(cursor, end);
  });
  if (cursor < text.length) parts.push(<span key="end">{text.slice(cursor)}</span>);
  return <>{parts}</>;
}

export default function RegexTester() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:regex", {
    pattern: "",
    text: "",
    flags: { g: true } as Record<string, boolean>,
  });
  const [showCheat, setShowCheat] = React.useState(false);

  const flagStr = REGEX_FLAGS.filter((f) => state.flags[f.flag])
    .map((f) => f.flag)
    .join("");

  const result = React.useMemo(
    () => runRegex(state.pattern, flagStr, state.text),
    [state.pattern, flagStr, state.text],
  );

  function loadSample() {
    setState((current) => ({
      ...current,
      pattern: REGEX_SAMPLE.pattern,
      text: REGEX_SAMPLE.text,
      flags: { g: true },
    }));
  }

  return (
    <div className="space-y-3">
      {/* 表达式 + flags */}
      <div className="space-y-2.5">
        <div
          className={cn(
            "flex h-11 items-center gap-1 rounded-lg border bg-surface px-3 transition-colors focus-within:border-border-strong",
            result.ok ? "border-border" : "border-danger/40",
          )}
        >
          <span className="font-mono text-base text-faint">/</span>
          <input
            value={state.pattern}
            onChange={(e) => setState((current) => ({ ...current, pattern: e.target.value }))}
            spellCheck={false}
            autoComplete="off"
            placeholder="输入正则表达式…"
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-sm text-fg placeholder:text-faint focus:outline-none"
          />
          <span className="font-mono text-base text-faint">/{flagStr}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {REGEX_FLAGS.map((f) => {
            const active = !!state.flags[f.flag];
            return (
              <button
                key={f.flag}
                type="button"
                title={f.label}
                onClick={() =>
                  setState((current) => ({
                    ...current,
                    flags: { ...current.flags, [f.flag]: !current.flags[f.flag] },
                  }))
                }
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-xs transition-colors",
                  active
                    ? "border-accent/40 bg-accent-soft text-fg"
                    : "border-border bg-surface text-muted hover:text-fg",
                )}
              >
                <span className="font-semibold">{f.flag}</span>
              </button>
            );
          })}
          <div className="ml-auto flex items-center gap-2">
            {state.pattern &&
              (result.ok ? (
                <StatusBadge tone={result.matches.length ? "valid" : "muted"} icon={false}>
                  {result.matches.length} 处匹配
                </StatusBadge>
              ) : (
                <StatusBadge tone="invalid">表达式无效</StatusBadge>
              ))}
            <Button size="sm" variant="ghost" onClick={loadSample}>
              {zh.common.sample}
            </Button>
          </div>
        </div>

        {!result.ok && <Callout title="正则表达式错误">{result.error}</Callout>}
      </div>

      {/* 测试文本 + 高亮 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Panel className={PANEL_H}>
          <PanelHeader label="测试文本">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setState((current) => ({ ...current, text: "" }))}
              disabled={!state.text}
            >
              {zh.common.clear}
            </Button>
          </PanelHeader>
          <CodeTextarea
            value={state.text}
            onChange={(e) => setState((current) => ({ ...current, text: e.target.value }))}
            placeholder="粘贴用于匹配的文本…"
          />
        </Panel>

        <Panel className={PANEL_H}>
          <PanelHeader label="高亮预览" />
          <div className="flex-1 overflow-auto whitespace-pre-wrap break-words px-4 py-3.5 font-mono text-[13px] leading-[1.7]">
            <Highlighted text={state.text} matches={result.matches} />
          </div>
        </Panel>
      </div>

      {/* 匹配明细 */}
      {result.ok && result.matches.length > 0 && (
        <Panel>
          <PanelHeader label="匹配明细" />
          <div className="max-h-[340px] overflow-auto">
            {result.matches.slice(0, 200).map((m, i) => {
              const namedKeys = Object.keys(m.named);
              return (
                <div key={i} className="border-b border-border px-4 py-3 last:border-0">
                  <div className="flex items-center justify-between font-mono text-[11px] text-faint">
                    <span>匹配 {i + 1}</span>
                    <span>位置 {m.index}</span>
                  </div>
                  <div className="mt-1 break-all font-mono text-sm text-fg">{m.match}</div>
                  {(m.groups.length > 0 || namedKeys.length > 0) && (
                    <div className="mt-2 space-y-1">
                      {m.groups.map((g, gi) => (
                        <div key={gi} className="flex gap-2 text-xs">
                          <span className="shrink-0 font-mono text-faint">${gi + 1}</span>
                          <span className="break-all font-mono text-muted">
                            {g === undefined ? "（未捕获）" : g}
                          </span>
                        </div>
                      ))}
                      {namedKeys.map((k) => (
                        <div key={k} className="flex gap-2 text-xs">
                          <span className="shrink-0 font-mono text-accent">{`<${k}>`}</span>
                          <span className="break-all font-mono text-muted">{m.named[k]}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      )}

      {/* 速查表 */}
      <div className="rounded-xl border border-border bg-surface">
        <button
          type="button"
          onClick={() => setShowCheat((s) => !s)}
          className="flex w-full items-center justify-between px-4 py-2.5 text-sm text-muted hover:text-fg"
        >
          <span className="font-medium">常用速查</span>
          <ChevronDown
            className={cn("size-4 transition-transform", showCheat && "rotate-180")}
          />
        </button>
        {showCheat && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border px-4 py-3 sm:grid-cols-3">
            {REGEX_CHEATSHEET.map((c) => (
              <div key={c.token} className="flex items-baseline gap-2 text-xs">
                <code className="shrink-0 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-accent">
                  {c.token}
                </code>
                <span className="text-muted">{c.desc}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
