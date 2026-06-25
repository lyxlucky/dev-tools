"use client";

import * as React from "react";
import { ArrowLeftRight } from "lucide-react";

import {
  convertYaml,
  YAML_SAMPLE,
  JSON_FOR_YAML_SAMPLE,
  type YamlDirection,
} from "@/lib/tools/yaml";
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

const PANEL_H = "h-[clamp(320px,52vh,560px)]";

export default function YamlTool() {
  const [input, setInput] = React.useState("");
  const [dir, setDir] = React.useState<YamlDirection>("yaml2json");

  const result = React.useMemo(() => convertYaml(input, dir), [input, dir]);
  const hasInput = input.trim().length > 0;

  const fromLabel = dir === "yaml2json" ? "YAML" : "JSON";
  const toLabel = dir === "yaml2json" ? "JSON" : "YAML";

  function loadSample() {
    setInput(dir === "yaml2json" ? YAML_SAMPLE : JSON_FOR_YAML_SAMPLE);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          options={[
            { label: "YAML → JSON", value: "yaml2json" },
            { label: "JSON → YAML", value: "json2yaml" },
          ]}
          value={dir}
          onChange={setDir}
        />
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setDir(dir === "yaml2json" ? "json2yaml" : "yaml2json")}
          aria-label={zh.common.swap}
        >
          <ArrowLeftRight className="size-4" />
        </Button>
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
          <PanelHeader label={`${zh.common.input} · ${fromLabel}`} />
          <CodeTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`粘贴 ${fromLabel}…`}
          />
        </Panel>

        <Panel className={PANEL_H}>
          <PanelHeader label={`${zh.common.output} · ${toLabel}`}>
            {hasInput &&
              (result.ok ? (
                <StatusBadge tone="valid">{zh.common.valid}</StatusBadge>
              ) : (
                <StatusBadge tone="invalid">{zh.common.invalid}</StatusBadge>
              ))}
            <CopyButton value={result.output} />
          </PanelHeader>
          {result.error ? (
            <div className="p-3">
              <Callout title={`${fromLabel} 解析错误`}>{result.error}</Callout>
            </div>
          ) : (
            <CodeOutput value={result.output} placeholder={zh.common.emptyInput} />
          )}
        </Panel>
      </SplitPanes>
    </div>
  );
}
