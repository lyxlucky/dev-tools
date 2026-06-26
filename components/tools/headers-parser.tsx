"use client";

import * as React from "react";

import { HEADERS_SAMPLE, headersToObject, parseHeaders } from "@/lib/tools/headers";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput, SplitPanes } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { zh } from "@/lib/i18n/zh";

export default function HeadersParser() {
  const [input, setInput] = useLocalStorageState("devkit:tool-state:headers", "");
  const rows = React.useMemo(() => parseHeaders(input), [input]);
  const json = React.useMemo(() => headersToObject(rows), [rows]);
  const hasInput = input.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="flex justify-end gap-1">
        <Button size="sm" variant="ghost" onClick={() => setInput(HEADERS_SAMPLE)}>
          {zh.common.sample}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setInput("")} disabled={!hasInput}>
          {zh.common.clear}
        </Button>
      </div>
      <SplitPanes>
        <Panel className="h-[clamp(300px,45vh,520px)]">
          <PanelHeader label="Headers" />
          <CodeTextarea value={input} onChange={(event) => setInput(event.target.value)} placeholder="粘贴 HTTP 请求头或响应头..." />
        </Panel>
        <Panel className="h-[clamp(300px,45vh,520px)]">
          <PanelHeader label={`解析结果 · ${rows.length} 项`}>
            <CopyButton value={json} label="复制 JSON" />
          </PanelHeader>
          {rows.length ? (
            <div className="flex-1 overflow-auto">
              <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(80px,0.7fr)] border-b border-border bg-surface-2/50 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-faint">
                <span>Key</span>
                <span>Value</span>
                <span>Note</span>
              </div>
              {rows.map((row, index) => (
                <div key={`${row.key}-${index}`} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(80px,0.7fr)] gap-3 border-b border-border px-4 py-2.5 text-[13px] last:border-0">
                  <span className="truncate font-mono font-medium text-accent" title={row.key}>{row.key}</span>
                  <span className="break-all font-mono text-muted">{row.value}</span>
                  <span className="text-muted">{row.note || "-"}</span>
                </div>
              ))}
            </div>
          ) : (
            <CodeOutput value="" placeholder={hasInput ? "未识别到 Header" : zh.common.emptyInput} />
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
