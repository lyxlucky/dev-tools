"use client";

import { RefreshCw } from "lucide-react";

import { createIds, type IdKind } from "@/lib/tools/uuid";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeOutput } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";

const DEFAULT_STATE = {
  kind: "uuid" as IdKind,
  count: 8,
  ids: [] as string[],
};

export default function UuidGenerator() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:uuid", DEFAULT_STATE);

  const output = state.ids.join("\n");

  function generate(nextKind = state.kind, nextCount = state.count) {
    setState((current) => ({
      ...current,
      kind: nextKind,
      count: nextCount,
      ids: createIds(nextKind, nextCount),
    }));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "UUID v4", value: "uuid" },
            { label: "ULID", value: "ulid" },
          ]}
          value={state.kind}
          onChange={(kind) => generate(kind, state.count)}
        />
        <label className="flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted">
          <span className="shrink-0">数量</span>
          <input
            type="number"
            min={1}
            max={200}
            value={state.count}
            onChange={(e) => {
              const count = Math.min(Math.max(Number(e.target.value) || 1, 1), 200);
              setState((current) => ({ ...current, count }));
            }}
            className="w-16 bg-transparent text-right font-mono text-fg focus:outline-none"
          />
        </label>
        <Button variant="primary" onClick={() => generate()}>
          <RefreshCw className="size-4" />
          生成
        </Button>
      </div>

      <Panel className="h-[clamp(360px,56vh,620px)]">
        <PanelHeader label={`${state.kind === "uuid" ? "UUID v4" : "ULID"} · ${state.ids.length} 个`}>
          <CopyButton value={output} />
        </PanelHeader>
        <CodeOutput value={output} placeholder="点击生成创建标识符" className="break-all" />
      </Panel>
    </div>
  );
}
