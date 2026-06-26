"use client";

import * as React from "react";

import { MARKDOWN_SAMPLE, renderMarkdown } from "@/lib/tools/markdown";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, SplitPanes } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { zh } from "@/lib/i18n/zh";

const PANEL_H = "h-[clamp(360px,56vh,640px)]";

export default function MarkdownPreview() {
  const [input, setInput] = useLocalStorageState("devkit:tool-state:markdown", "");
  const html = React.useMemo(() => renderMarkdown(input).html, [input]);
  const hasInput = input.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex justify-end gap-1">
        <Button size="sm" variant="ghost" onClick={() => setInput(MARKDOWN_SAMPLE)}>
          {zh.common.sample}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setInput("")} disabled={!hasInput}>
          {zh.common.clear}
        </Button>
      </div>
      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label="Markdown" />
          <CodeTextarea value={input} onChange={(event) => setInput(event.target.value)} placeholder="输入 Markdown..." />
        </Panel>
        <Panel className={PANEL_H}>
          <PanelHeader label="预览">
            <CopyButton value={html} label="复制 HTML" />
          </PanelHeader>
          {hasInput ? (
            <div
              className="prose-lite flex-1 overflow-auto px-4 py-3.5 text-sm leading-relaxed text-fg"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-faint">
              输入 Markdown 后显示预览
            </div>
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
