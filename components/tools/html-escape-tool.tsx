"use client";

import * as React from "react";

import { escapeHtml, HTML_SAMPLE, unescapeHtml } from "@/lib/tools/html";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput, SplitPanes } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { zh } from "@/lib/i18n/zh";

type Mode = "escape" | "unescape";
const PANEL_H = "h-[clamp(300px,46vh,520px)]";

export default function HtmlEscapeTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:html-escape", {
    input: "",
    mode: "escape" as Mode,
  });
  const output = React.useMemo(
    () => (state.mode === "escape" ? escapeHtml(state.input) : unescapeHtml(state.input)),
    [state.input, state.mode],
  );
  const hasInput = state.input.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "转义", value: "escape" },
            { label: "反转义", value: "unescape" },
          ]}
          value={state.mode}
          onChange={(mode) => setState((current) => ({ ...current, mode }))}
        />
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: HTML_SAMPLE }))}>
            {zh.common.sample}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: "" }))} disabled={!hasInput}>
            {zh.common.clear}
          </Button>
        </div>
      </div>

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.input} />
          <CodeTextarea
            value={state.input}
            onChange={(event) => setState((current) => ({ ...current, input: event.target.value }))}
            placeholder="输入 HTML 或实体文本..."
          />
        </Panel>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.output}>
            <CopyButton value={output} />
          </PanelHeader>
          <CodeOutput value={output} placeholder={zh.common.emptyInput} className="break-all" />
        </Panel>
      </SplitPanes>
    </div>
  );
}
