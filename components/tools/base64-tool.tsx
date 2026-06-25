"use client";

import * as React from "react";

import {
  encodeBase64,
  decodeBase64,
  BASE64_TEXT_SAMPLE,
  BASE64_DECODE_SAMPLE,
} from "@/lib/tools/base64";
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

const PANEL_H = "h-[clamp(300px,46vh,520px)]";

export default function Base64Tool() {
  const [input, setInput] = React.useState("");
  const [mode, setMode] = React.useState<"encode" | "decode">("encode");

  const result = React.useMemo(() => {
    if (mode === "encode") return { ok: true, output: encodeBase64(input) };
    return decodeBase64(input);
  }, [input, mode]);
  const hasInput = input.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "文本 → Base64", value: "encode" },
            { label: "Base64 → 文本", value: "decode" },
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="ml-auto flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              setInput(mode === "encode" ? BASE64_TEXT_SAMPLE : BASE64_DECODE_SAMPLE)
            }
          >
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
            placeholder={mode === "encode" ? "输入文本…" : "粘贴 Base64…"}
          />
        </Panel>

        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.output}>
            {hasInput && mode === "decode" && !result.ok && (
              <StatusBadge tone="invalid">{zh.common.invalid}</StatusBadge>
            )}
            <CopyButton value={result.output} />
          </PanelHeader>
          {result.error ? (
            <div className="p-3">
              <Callout title="解码失败">{result.error}</Callout>
            </div>
          ) : (
            <CodeOutput
              value={result.output}
              placeholder={zh.common.emptyInput}
              className="break-all"
            />
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
