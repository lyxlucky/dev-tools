"use client";

import * as React from "react";

import { JSON_PATH_SAMPLE, queryJsonPath } from "@/lib/tools/json-path";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput, SplitPanes } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout, StatusBadge } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

const PANEL_H = "h-[clamp(320px,50vh,560px)]";

export default function JsonPathTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:json-path", {
    input: "",
    path: "$.user.roles[0]",
  });
  const result = React.useMemo(() => queryJsonPath(state.input, state.path), [state.input, state.path]);
  const hasInput = state.input.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={state.path}
          onChange={(event) => setState((current) => ({ ...current, path: event.target.value }))}
          placeholder="$.user.roles[0]"
          className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-fg placeholder:text-faint focus:outline-none"
        />
        <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: JSON_PATH_SAMPLE }))}>
          {zh.common.sample}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: "" }))} disabled={!hasInput}>
          {zh.common.clear}
        </Button>
      </div>

      {result.error && <Callout title="查询失败">{result.error}</Callout>}

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label="JSON">
            {hasInput && <StatusBadge tone={result.ok ? "valid" : "invalid"}>{result.ok ? "可查询" : "错误"}</StatusBadge>}
          </PanelHeader>
          <CodeTextarea
            value={state.input}
            onChange={(event) => setState((current) => ({ ...current, input: event.target.value }))}
            placeholder="粘贴 JSON..."
          />
        </Panel>
        <Panel className={PANEL_H}>
          <PanelHeader label="提取结果">
            <CopyButton value={result.output} />
          </PanelHeader>
          <CodeOutput value={result.output} placeholder={zh.common.emptyInput} />
        </Panel>
      </SplitPanes>
    </div>
  );
}
