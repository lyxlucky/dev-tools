"use client";

import * as React from "react";

import { processJson, JSON_SAMPLE } from "@/lib/tools/json";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import {
  Panel,
  PanelHeader,
  CodeTextarea,
  CodeOutput,
  SplitPanes,
} from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { StatusBadge, Callout } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

const PANEL_H = "h-[clamp(320px,52vh,560px)]";

export default function JsonFormatter() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:json-format", {
    input: "",
    mode: "format" as "format" | "minify",
    indent: "2" as "2" | "4" | "tab",
  });

  const result = React.useMemo(
    () =>
      processJson(
        state.input,
        state.mode,
        state.indent === "tab" ? "\t" : Number(state.indent),
      ),
    [state.input, state.mode, state.indent],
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
        {state.mode === "format" && (
          <Segmented
            size="sm"
            options={[
              { label: "2 空格", value: "2" },
              { label: "4 空格", value: "4" },
              { label: "Tab", value: "tab" },
            ]}
            value={state.indent}
            onChange={(indent) => setState((current) => ({ ...current, indent }))}
          />
        )}
        <div className="ml-auto flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setState((current) => ({ ...current, input: JSON_SAMPLE }))}
          >
            {zh.common.sample}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setState((current) => ({ ...current, input: "" }))}
            disabled={!hasInput}
          >
            {zh.common.clear}
          </Button>
        </div>
      </div>

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.input} />
          <CodeTextarea
            value={state.input}
            onChange={(e) => setState((current) => ({ ...current, input: e.target.value }))}
            placeholder={'粘贴 JSON…\n例如 {"hello": "world"}'}
          />
        </Panel>

        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.output}>
            {hasInput &&
              (result.ok ? (
                <StatusBadge tone="valid">{zh.common.valid}</StatusBadge>
              ) : (
                <StatusBadge tone="invalid">{zh.common.invalid}</StatusBadge>
              ))}
            <CopyButton value={result.output} />
          </PanelHeader>
          {result.error ? (
            <div className="p-3">
              <Callout title="JSON 解析错误">
                {result.error.message}
                {result.error.line
                  ? `（第 ${result.error.line} 行，第 ${result.error.column} 列）`
                  : ""}
              </Callout>
            </div>
          ) : (
            <CodeOutput value={result.output} placeholder={zh.common.emptyInput} />
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
