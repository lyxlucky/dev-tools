"use client";

import { Search } from "lucide-react";
import { usePalette } from "@/components/shell/palette-context";
import { zh } from "@/lib/i18n/zh";

export function HeroSearch() {
  const { open } = usePalette();
  return (
    <button
      type="button"
      onClick={open}
      className="group flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm text-faint shadow-sm transition-colors hover:border-border-strong hover:text-muted"
    >
      <Search className="size-4" />
      <span className="flex-1 truncate">{zh.nav.searchPlaceholder}</span>
      <kbd className="shrink-0 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-faint">
        ⌘K
      </kbd>
    </button>
  );
}
