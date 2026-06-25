import { parse, stringify } from "yaml";

export type YamlDirection = "yaml2json" | "json2yaml";

export interface YamlResult {
  ok: boolean;
  output: string;
  error?: string;
}

export function convertYaml(input: string, dir: YamlDirection): YamlResult {
  if (!input.trim()) return { ok: true, output: "" };
  try {
    if (dir === "yaml2json") {
      const data = parse(input);
      return { ok: true, output: JSON.stringify(data, null, 2) };
    }
    const obj = JSON.parse(input);
    return { ok: true, output: stringify(obj) };
  } catch (e) {
    return { ok: false, output: "", error: e instanceof Error ? e.message : String(e) };
  }
}

export const YAML_SAMPLE = `name: DevKit
clientSide: true
tools:
  - json
  - yaml
  - regex
meta:
  stars: 42
  license: null`;

export const JSON_FOR_YAML_SAMPLE = `{
  "name": "DevKit",
  "clientSide": true,
  "tools": ["json", "yaml", "regex"],
  "meta": { "stars": 42, "license": null }
}`;
