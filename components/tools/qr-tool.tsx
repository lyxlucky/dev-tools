"use client";

import * as React from "react";
import { Download } from "lucide-react";

import { generateQrSvg, QR_SAMPLE, type QrResult } from "@/lib/tools/qr";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout, StatusBadge } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

export default function QrTool() {
  const [input, setInput] = useLocalStorageState("devkit:tool-state:qr", "");
  const [showSource, setShowSource] = React.useState(false);
  const [result, setResult] = React.useState<QrResult>({ ok: true, svg: "", size: 0 });
  const [loading, setLoading] = React.useState(false);
  const hasInput = input.length > 0;
  const byteLength = React.useMemo(() => new TextEncoder().encode(input || "DevKit").length, [input]);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    generateQrSvg(input).then((next) => {
      if (!active) return;
      setResult(next);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [input]);

  function downloadSvg() {
    if (!result.svg) return;
    const blob = new Blob([result.svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "devkit-qr.svg";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <Panel className="lg:min-h-[520px]">
          <PanelHeader label="内容">
            <span className="font-mono text-[11px] text-faint">{byteLength} B</span>
          </PanelHeader>
          <div className="flex min-h-0 flex-1 flex-col">
            <CodeTextarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="输入 URL 或文本..."
              className="min-h-[180px] flex-none lg:min-h-0 lg:flex-1"
            />
            <div className="border-t border-border p-3">
              <div className="flex flex-wrap gap-1.5">
                <Button size="sm" variant="ghost" onClick={() => setInput(QR_SAMPLE)}>
                  {zh.common.sample}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setInput("")} disabled={!hasInput}>
                  {zh.common.clear}
                </Button>
                <Button size="sm" variant="secondary" onClick={downloadSvg} disabled={!result.svg}>
                  <Download className="size-4" />
                  SVG
                </Button>
                <CopyButton value={result.svg} label="复制 SVG" />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {loading ? (
                  <StatusBadge tone="muted">生成中</StatusBadge>
                ) : result.ok ? (
                  <StatusBadge tone="valid">可扫描</StatusBadge>
                ) : (
                  <StatusBadge tone="invalid">生成失败</StatusBadge>
                )}
                <span className="font-mono text-[11px] text-faint">
                  ECC M · SVG
                </span>
              </div>
            </div>
          </div>
        </Panel>

        <Panel className="min-h-[420px] lg:min-h-[520px]">
          <PanelHeader label="预览" />
          <div className="flex flex-1 items-center justify-center bg-surface-2/45 p-5 sm:p-8">
            {loading ? (
              <div className="font-mono text-xs text-faint">Generating...</div>
            ) : result.ok ? (
              <div className="w-full max-w-[360px] rounded-xl border border-border bg-white p-[clamp(18px,5vw,34px)] shadow-lg shadow-black/10">
                <div
                  className="mx-auto aspect-square w-full overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: result.svg }}
                />
              </div>
            ) : (
              <div className="w-full max-w-md">
                <Callout title="无法生成二维码">{result.error}</Callout>
              </div>
            )}
          </div>
        </Panel>
      </div>

      <Panel>
        <PanelHeader label="SVG 源码">
          <Button size="sm" variant="ghost" onClick={() => setShowSource((value) => !value)}>
            {showSource ? "收起" : "查看"}
          </Button>
          <CopyButton value={result.svg} />
        </PanelHeader>
        {showSource && (
          <div className="h-[220px]">
            <CodeOutput value={result.svg} placeholder={zh.common.emptyInput} className="text-xs" />
          </div>
        )}
      </Panel>
    </div>
  );
}
