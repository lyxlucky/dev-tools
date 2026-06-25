"use client";

import * as React from "react";

import {
  encodeUrl,
  decodeUrl,
  parseQuery,
  URL_ENCODE_SAMPLE,
  URL_QUERY_SAMPLE,
} from "@/lib/tools/url";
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

type Mode = "encode" | "decode" | "params";
const PANEL_H = "h-[clamp(300px,46vh,520px)]";

export default function UrlCodec() {
  const [input, setInput] = React.useState("");
  const [mode, setMode] = React.useState<Mode>("encode");

  const encoded = React.useMemo(() => encodeUrl(input), [input]);
  const decoded = React.useMemo(() => decodeUrl(input), [input]);
  const params = React.useMemo(() => parseQuery(input), [input]);
  const hasInput = input.trim().length > 0;

  function loadSample() {
    setInput(mode === "params" ? URL_QUERY_SAMPLE : URL_ENCODE_SAMPLE);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "编码", value: "encode" },
            { label: "解码", value: "decode" },
            { label: "参数解析", value: "params" },
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={loadSample}>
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
        </div>
      </div>

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.input} />
          <CodeTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === "params" ? "粘贴完整 URL 或查询串…" : "输入内容或 URL…"
            }
            className="break-all"
          />
        </Panel>

        {mode === "params" ? (
          <Panel className={PANEL_H}>
            <PanelHeader label="查询参数">
              {hasInput && (
                <span className="font-mono text-[11px] text-faint">
                  {params.length} 项
                </span>
              )}
            </PanelHeader>
            {params.length === 0 ? (
              <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-faint">
                {hasInput ? "未发现查询参数" : zh.common.emptyInput}
              </div>
            ) : (
              <div className="flex-1 overflow-auto">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] border-b border-border bg-surface-2/50 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-faint">
                  <span>键</span>
                  <span>值</span>
                </div>
                {params.map((p, i) => (
                  <div
                    key={`${p.key}-${i}`}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-3 border-b border-border px-4 py-2.5 text-[13px] last:border-0"
                  >
                    <span className="truncate font-mono font-medium text-accent" title={p.key}>
                      {p.key}
                    </span>
                    <span className="break-all font-mono text-muted">{p.value}</span>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        ) : (
          <Panel className={PANEL_H}>
            <PanelHeader label={zh.common.output}>
              {hasInput && mode === "decode" && !decoded.ok && (
                <StatusBadge tone="invalid">{zh.common.invalid}</StatusBadge>
              )}
              <CopyButton value={mode === "encode" ? encoded : decoded.output} />
            </PanelHeader>
            {mode === "decode" && decoded.error ? (
              <div className="p-3">
                <Callout title="解码失败">{decoded.error}</Callout>
              </div>
            ) : (
              <CodeOutput
                value={mode === "encode" ? encoded : decoded.output}
                placeholder={zh.common.emptyInput}
                className="break-all"
              />
            )}
          </Panel>
        )}
      </SplitPanes>
    </div>
  );
}
