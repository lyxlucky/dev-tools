"use client";

import * as React from "react";

import { formatSql, minifySql, SQL_SAMPLE } from "@/lib/tools/sql";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput, SplitPanes } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { zh } from "@/lib/i18n/zh";

type Mode = "format" | "minify";
const PANEL_H = "h-[clamp(320px,50vh,560px)]";

export default function SqlFormatter() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:sql", {
    input: "",
    mode: "format" as Mode,
    uppercase: true,
  });
  const output = React.useMemo(
    () => (state.mode === "format" ? formatSql(state.input, state.uppercase) : minifySql(state.input)),
    [state.input, state.mode, state.uppercase],
  );
  const hasInput = state.input.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "格式化", value: "format" },
            { label: "压缩", value: "minify" },
          ]}
          value={state.mode}
          onChange={(mode) => setState((current) => ({ ...current, mode }))}
        />
        <label className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={state.uppercase}
            onChange={(event) => setState((current) => ({ ...current, uppercase: event.target.checked }))}
            className="size-4 accent-[var(--accent)]"
          />
          关键字大写
        </label>
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: SQL_SAMPLE }))}>
            {zh.common.sample}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: "" }))} disabled={!hasInput}>
            {zh.common.clear}
          </Button>
        </div>
      </div>
      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label="SQL" />
          <CodeTextarea value={state.input} onChange={(event) => setState((current) => ({ ...current, input: event.target.value }))} placeholder="粘贴 SQL..." />
        </Panel>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.output}>
            <CopyButton value={output} />
          </PanelHeader>
          <CodeOutput value={output} placeholder={zh.common.emptyInput} />
        </Panel>
      </SplitPanes>
    </div>
  );
}
