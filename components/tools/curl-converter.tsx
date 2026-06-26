"use client";

import * as React from "react";

import { convertCurl, CURL_SAMPLE } from "@/lib/tools/curl";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout, StatusBadge } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

type Target = "fetch" | "axios" | "python";

export default function CurlConverter() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:curl", {
    input: "",
    target: "fetch" as Target,
  });
  const result = React.useMemo(() => convertCurl(state.input), [state.input]);
  const output = state.target === "fetch" ? result.fetchCode : state.target === "axios" ? result.axiosCode : result.pythonCode;
  const hasInput = state.input.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "fetch", value: "fetch" },
            { label: "axios", value: "axios" },
            { label: "Python", value: "python" },
          ]}
          value={state.target}
          onChange={(target) => setState((current) => ({ ...current, target }))}
        />
        <div className="ml-auto flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: CURL_SAMPLE }))}>
            {zh.common.sample}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setState((current) => ({ ...current, input: "" }))} disabled={!hasInput}>
            {zh.common.clear}
          </Button>
        </div>
      </div>

      {result.error && <Callout title="转换失败">{result.error}</Callout>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Panel className="h-[clamp(300px,48vh,560px)]">
          <PanelHeader label="curl">
            {hasInput && <StatusBadge tone={result.ok ? "valid" : "invalid"}>{result.ok ? "已解析" : "错误"}</StatusBadge>}
          </PanelHeader>
          <CodeTextarea value={state.input} onChange={(event) => setState((current) => ({ ...current, input: event.target.value }))} placeholder="粘贴 curl 命令..." />
        </Panel>
        <Panel className="h-[clamp(300px,48vh,560px)]">
          <PanelHeader label={state.target}>
            <CopyButton value={output} />
          </PanelHeader>
          <CodeOutput value={output} placeholder={zh.common.emptyInput} />
        </Panel>
      </div>
    </div>
  );
}
