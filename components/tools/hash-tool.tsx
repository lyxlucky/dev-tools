"use client";

import * as React from "react";

import {
  digestText,
  hmacSha256,
  HASH_SAMPLE,
  type HashAlgorithm,
} from "@/lib/tools/hash";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeTextarea, CodeOutput, SplitPanes } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { Callout, StatusBadge } from "@/components/ui/feedback";
import { zh } from "@/lib/i18n/zh";

type Mode = "digest" | "hmac";

const DEFAULT_STATE = {
  input: "",
  mode: "digest" as Mode,
  algorithm: "SHA-256" as HashAlgorithm,
  secret: "",
};

const PANEL_H = "h-[clamp(300px,46vh,520px)]";

export default function HashTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:hash", DEFAULT_STATE);
  const [output, setOutput] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();

  React.useEffect(() => {
    let active = true;

    async function run() {
      const result =
        state.mode === "hmac"
          ? await hmacSha256(state.input, state.secret)
          : await digestText(state.input, state.algorithm);
      if (!active) return;
      setOutput(result.output);
      setError(result.error);
    }

    run();
    return () => {
      active = false;
    };
  }, [state.algorithm, state.input, state.mode, state.secret]);

  const hasInput = state.input.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "Hash", value: "digest" },
            { label: "HMAC-SHA256", value: "hmac" },
          ]}
          value={state.mode}
          onChange={(mode) => setState((current) => ({ ...current, mode }))}
        />
        {state.mode === "digest" && (
          <Segmented
            size="sm"
            options={[
              { label: "MD5", value: "MD5" },
              { label: "SHA-1", value: "SHA-1" },
              { label: "SHA-256", value: "SHA-256" },
              { label: "SHA-512", value: "SHA-512" },
            ]}
            value={state.algorithm}
            onChange={(algorithm) => setState((current) => ({ ...current, algorithm }))}
          />
        )}
        <div className="ml-auto flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setState((current) => ({ ...current, input: HASH_SAMPLE }))}
          >
            {zh.common.sample}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setState((current) => ({ ...current, input: "", secret: "" }))}
            disabled={!hasInput && !state.secret}
          >
            {zh.common.clear}
          </Button>
        </div>
      </div>

      {state.mode === "hmac" && (
        <input
          value={state.secret}
          onChange={(e) => setState((current) => ({ ...current, secret: e.target.value }))}
          placeholder="输入密钥"
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-fg placeholder:text-faint focus:outline-none"
        />
      )}

      <SplitPanes>
        <Panel className={PANEL_H}>
          <PanelHeader label={zh.common.input} />
          <CodeTextarea
            value={state.input}
            onChange={(e) => setState((current) => ({ ...current, input: e.target.value }))}
            placeholder="输入要计算摘要的文本…"
          />
        </Panel>

        <Panel className={PANEL_H}>
          <PanelHeader label={state.mode === "hmac" ? "HMAC-SHA256" : state.algorithm}>
            {hasInput && !error && <StatusBadge tone="valid">{zh.common.valid}</StatusBadge>}
            <CopyButton value={output} />
          </PanelHeader>
          {error ? (
            <div className="p-3">
              <Callout title="计算失败">{error}</Callout>
            </div>
          ) : (
            <CodeOutput value={output} placeholder={zh.common.emptyInput} className="break-all" />
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
