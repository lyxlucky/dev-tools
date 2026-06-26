"use client";

import * as React from "react";

import {
  encodeUrl,
  decodeUrl,
  parseQuery,
  URL_ENCODE_SAMPLE,
  URL_QUERY_SAMPLE,
} from "@/lib/tools/url";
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

type Mode = "encode" | "decode" | "params";
const PANEL_H = "h-[clamp(300px,46vh,520px)]";

export default function UrlCodec() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:url", {
    input: "",
    mode: "encode" as Mode,
  });

  const encoded = React.useMemo(() => encodeUrl(state.input), [state.input]);
  const decoded = React.useMemo(() => decodeUrl(state.input), [state.input]);
  const params = React.useMemo(() => parseQuery(state.input), [state.input]);
  const hasInput = state.input.trim().length > 0;

  function loadSample() {
    setState((current) => ({
      ...current,
      input: state.mode === "params" ? URL_QUERY_SAMPLE : URL_ENCODE_SAMPLE,
    }));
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
          value={state.mode}
          onChange={(mode) => setState((current) => ({ ...current, mode }))}
        />
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={loadSample}>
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
            placeholder={
              state.mode === "params" ? "粘贴完整 URL 或查询串…" : "输入内容或 URL…"
            }
            className="break-all"
          />
        </Panel>

        {state.mode === "params" ? (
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
              {hasInput && state.mode === "decode" && !decoded.ok && (
                <StatusBadge tone="invalid">{zh.common.invalid}</StatusBadge>
              )}
              <CopyButton value={state.mode === "encode" ? encoded : decoded.output} />
            </PanelHeader>
            {state.mode === "decode" && decoded.error ? (
              <div className="p-3">
                <Callout title="解码失败">{decoded.error}</Callout>
              </div>
            ) : (
              <CodeOutput
                value={state.mode === "encode" ? encoded : decoded.output}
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
