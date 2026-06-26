"use client";

import * as React from "react";

import { COLOR_SAMPLE, parseColor } from "@/lib/tools/color";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-0">
      <span className="text-[13px] text-muted">{label}</span>
      <div className="flex min-w-0 items-center gap-1">
        <span className="truncate font-mono text-[13px] text-fg">{value}</span>
        <CopyButton value={value} label="" className="px-1.5" />
      </div>
    </div>
  );
}

export default function ColorTool() {
  const [input, setInput] = useLocalStorageState("devkit:tool-state:color", "");
  const color = React.useMemo(() => parseColor(input), [input]);
  const hasInput = input.trim().length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="输入 HEX 或 rgb(...)，例如 #b4dd1e"
          className="h-12 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-fg placeholder:text-faint focus:outline-none"
        />
        <Button size="sm" variant="ghost" onClick={() => setInput(COLOR_SAMPLE)}>
          {zh.common.sample}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setInput("")} disabled={!hasInput}>
          {zh.common.clear}
        </Button>
      </div>

      {hasInput && !color && <Callout title="无法识别颜色">支持 #rgb、#rrggbb、#rrggbbaa、rgb()、rgba()。</Callout>}

      {color && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_minmax(0,1fr)]">
          <Panel>
            <PanelHeader label="预览" />
            <div className="p-4">
              <div
                className="h-44 rounded-lg border border-border shadow-inner"
                style={{
                  background:
                    "linear-gradient(45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(-45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--surface-2) 75%), linear-gradient(-45deg, transparent 75%, var(--surface-2) 75%)",
                  backgroundColor: color.hex,
                  backgroundSize: "20px 20px",
                  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
                }}
              />
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-2">
                  <div className="text-faint">白底对比</div>
                  <div className="font-mono text-fg">{color.contrastOnWhite}</div>
                </div>
                <div className="rounded-lg border border-border bg-surface-2 px-3 py-2">
                  <div className="text-faint">黑底对比</div>
                  <div className="font-mono text-fg">{color.contrastOnBlack}</div>
                </div>
              </div>
            </div>
          </Panel>
          <Panel>
            <PanelHeader label="格式" />
            <Row label="HEX" value={color.hex} />
            <Row label="RGB" value={color.rgb} />
            <Row label="HSL" value={color.hsl} />
            <Row label="Alpha" value={String(Number(color.alpha.toFixed(3)))} />
          </Panel>
        </div>
      )}
    </div>
  );
}
