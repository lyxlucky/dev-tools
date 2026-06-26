export type CodeFontId =
  | "system"
  | "jetbrains"
  | "cascadia"
  | "fira"
  | "source-code"
  | "roboto-mono"
  | "consolas";

export interface CodeFontOption {
  id: CodeFontId;
  name: string;
  stack: string;
  onlineHref?: string;
}

const BUNNY = "https://fonts.bunny.net/css?family=";

export const CODE_FONT_OPTIONS: CodeFontOption[] = [
  {
    id: "system",
    name: "系统默认",
    stack: '"SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "Courier New", monospace',
  },
  {
    id: "jetbrains",
    name: "JetBrains Mono",
    stack: '"JetBrains Mono", "SFMono-Regular", "Menlo", "Consolas", monospace',
    onlineHref: `${BUNNY}jetbrains-mono:400,500,600&display=swap`,
  },
  {
    id: "cascadia",
    name: "Cascadia Code",
    stack: '"Cascadia Code", "Cascadia Mono", "Consolas", monospace',
  },
  {
    id: "fira",
    name: "Fira Code",
    stack: '"Fira Code", "SFMono-Regular", "Consolas", monospace',
    onlineHref: `${BUNNY}fira-code:400,500,600&display=swap`,
  },
  {
    id: "source-code",
    name: "Source Code Pro",
    stack: '"Source Code Pro", "SFMono-Regular", "Consolas", monospace',
    onlineHref: `${BUNNY}source-code-pro:400,500,600&display=swap`,
  },
  {
    id: "roboto-mono",
    name: "Roboto Mono",
    stack: '"Roboto Mono", "SFMono-Regular", "Consolas", monospace',
    onlineHref: `${BUNNY}roboto-mono:400,500,600&display=swap`,
  },
  {
    id: "consolas",
    name: "Consolas",
    stack: '"Consolas", "Courier New", monospace',
  },
];

export const DEFAULT_CODE_FONT: CodeFontId = "system";

export function getCodeFont(id: string | null | undefined): CodeFontOption {
  return CODE_FONT_OPTIONS.find((option) => option.id === id) ?? CODE_FONT_OPTIONS[0];
}
