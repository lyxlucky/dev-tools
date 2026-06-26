"use client";

import * as React from "react";
import { RefreshCw } from "lucide-react";

import { estimateEntropy, generatePassword } from "@/lib/tools/password";
import { useLocalStorageState } from "@/lib/hooks/use-local-storage-state";
import { Panel, PanelHeader, CodeOutput } from "@/components/ui/panel";
import { CopyButton } from "@/components/ui/copy-button";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/feedback";

const DEFAULT_STATE = {
  length: 24,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  password: "",
};

export default function PasswordTool() {
  const [state, setState] = useLocalStorageState("devkit:tool-state:password", DEFAULT_STATE);
  const entropy = estimateEntropy(state);

  function generate() {
    setState((current) => ({ ...current, password: generatePassword(current) }));
  }

  function toggle(key: "uppercase" | "lowercase" | "numbers" | "symbols") {
    setState((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <Panel>
          <PanelHeader label="字符集" />
          <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
            {[
              ["uppercase", "大写"],
              ["lowercase", "小写"],
              ["numbers", "数字"],
              ["symbols", "符号"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => toggle(key as "uppercase" | "lowercase" | "numbers" | "symbols")}
                className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                  state[key as keyof typeof state]
                    ? "border-accent/40 bg-accent-soft text-fg"
                    : "border-border bg-surface text-muted hover:bg-surface-2"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Panel>
        <Panel>
          <PanelHeader label="长度" />
          <div className="p-4">
            <input
              type="range"
              min={8}
              max={96}
              value={state.length}
              onChange={(event) => setState((current) => ({ ...current, length: Number(event.target.value) }))}
              className="w-full accent-[var(--accent)]"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-2xl font-semibold text-fg">{state.length}</span>
              <StatusBadge tone={entropy >= 120 ? "valid" : entropy >= 80 ? "warning" : "muted"} icon={false}>
                {entropy} bits
              </StatusBadge>
            </div>
          </div>
        </Panel>
      </div>

      <Panel className="h-[220px]">
        <PanelHeader label="密码">
          <Button size="sm" variant="primary" onClick={generate}>
            <RefreshCw className="size-4" />
            生成
          </Button>
          <CopyButton value={state.password} />
        </PanelHeader>
        <CodeOutput value={state.password} placeholder="点击生成创建密码" className="break-all text-base" />
      </Panel>
    </div>
  );
}
