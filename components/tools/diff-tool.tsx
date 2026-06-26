"use client";

import * as React from "react";

import { DIFF_LEFT_SAMPLE, DIFF_RIGHT_SAMPLE, diffLines, type DiffPart } from "@/lib/tools/diff";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, SplitPanes } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/feedback";
import { cn } from "@/lib/utils";
import { zh } from "@/lib/i18n/zh";

const DEFAULT_STATE = {
  left: "",
  right: "",
  ignoreWhitespace: false,
};

const PANEL_H = "h-[clamp(260px,38vh,430px)]";

function lineClass(kind: DiffPart["kind"]) {
  if (kind === "added") return "bg-success-soft text-fg";
  if (kind === "removed") return "bg-danger-soft text-fg";
  return "text-muted";
}

export default function DiffTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:diff", DEFAULT_STATE);
  const result = React.useMemo(
    () => diffLines(state.left, state.right, state.ignoreWhitespace),
    [state.ignoreWhitespace, state.left, state.right],
  );
  const hasInput = state.left.length > 0 || state.right.length > 0;

  function loadSample() {
    setState((current) => ({
      ...current,
      left: DIFF_LEFT_SAMPLE,
      right: DIFF_RIGHT_SAMPLE,
    }));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={state.ignoreWhitespace}
            onChange={(e) =>
              setState((current) => ({ ...current, ignoreWhitespace: e.target.checked }))
            }
            className="size-4 accent-[var(--accent)]"
          />
          忽略空白差异
        </label>
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={loadSample}>
            {zh.common.sample}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setState((current) => ({ ...current, left: "", right: "" }))}
            disabled={!hasInput}
          >
            {zh.common.clear}
          </Button>
        </div>
      </div>

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label="左侧文本" />
          <CodeTextarea
            value={state.left}
            onChange={(e) => setState((current) => ({ ...current, left: e.target.value }))}
            placeholder="粘贴原始文本…"
          />
        </Panel>
        <Panel className={PANEL_H}>
          <PanelHeader label="右侧文本" />
          <CodeTextarea
            value={state.right}
            onChange={(e) => setState((current) => ({ ...current, right: e.target.value }))}
            placeholder="粘贴修改后文本…"
          />
        </Panel>
      </SplitPanes>

      <Panel className="h-[clamp(320px,48vh,560px)]">
        <PanelHeader label="行级 Diff">
          <StatusBadge tone={result.stats.added ? "valid" : "muted"} icon={false}>
            +{result.stats.added}
          </StatusBadge>
          <StatusBadge tone={result.stats.removed ? "invalid" : "muted"} icon={false}>
            -{result.stats.removed}
          </StatusBadge>
        </PanelHeader>
        {hasInput ? (
          <div className="flex-1 overflow-auto py-2 font-mono text-[13px] leading-6">
            {result.parts.map((part, index) => (
              <div
                key={`${part.kind}-${index}`}
                className={cn("grid grid-cols-[56px_56px_24px_minmax(0,1fr)] px-3", lineClass(part.kind))}
              >
                <span className="select-none text-right text-faint">{part.oldLine ?? ""}</span>
                <span className="select-none text-right text-faint">{part.newLine ?? ""}</span>
                <span className="select-none text-center text-faint">
                  {part.kind === "added" ? "+" : part.kind === "removed" ? "-" : ""}
                </span>
                <span className="whitespace-pre-wrap break-words pl-2">{part.value || " "}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-faint">
            输入两段文本后显示差异
          </div>
        )}
      </Panel>
    </div>
  );
}
