"use client";

import * as React from "react";
import { Check, ChevronDown, Type } from "lucide-react";

import {
  CODE_FONT_OPTIONS,
  DEFAULT_CODE_FONT,
  getCodeFont,
  type CodeFontId,
} from "@/lib/font-options";
import { readSavedCodeFont, saveCodeFont } from "./font-provider";
import { cn } from "@/lib/utils";

export function FontSelect() {
  const [fontId, setFontId] = React.useState<CodeFontId>(DEFAULT_CODE_FONT);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setFontId(readSavedCodeFont());
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function changeFont(next: CodeFontId) {
    setFontId(next);
    saveCodeFont(next);
    setOpen(false);
  }

  const current = getCodeFont(fontId);

  return (
    <div ref={rootRef} className="relative min-w-0 flex-1">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="代码字体"
        title={`代码字体：${current.name}`}
        className={cn(
          "group flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-2.5 text-left text-[13px] text-muted transition-colors",
          "hover:border-border-strong hover:bg-surface-2 hover:text-fg",
          open && "border-border-strong bg-surface-2 text-fg",
        )}
      >
        <Type className="size-4 shrink-0 text-faint transition-colors group-hover:text-muted" strokeWidth={1.7} />
        <span className="min-w-0 flex-1 truncate font-mono text-xs">{current.name}</span>
        <ChevronDown
          className={cn("size-3.5 shrink-0 text-faint transition-transform", open && "rotate-180")}
          strokeWidth={1.8}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="代码字体"
          className="animate-rise absolute bottom-[calc(100%+8px)] left-0 z-50 w-[238px] overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-2xl shadow-black/20"
        >
          <div className="px-2 pb-1.5 pt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">
            Code Font
          </div>
          {CODE_FONT_OPTIONS.map((option) => {
            const active = option.id === fontId;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => changeFont(option.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                  active ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2/70 hover:text-fg",
                )}
              >
                <span
                  className="min-w-0 flex-1 truncate"
                  style={{ fontFamily: option.stack }}
                >
                  {option.name}
                </span>
                {option.onlineHref && (
                  <span className="shrink-0 rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-faint">
                    在线
                  </span>
                )}
                <span
                  className="hidden shrink-0 font-mono text-[11px] text-faint sm:inline"
                  style={{ fontFamily: option.stack }}
                >
                  Aa
                </span>
                <Check
                  className={cn("size-4 shrink-0 text-accent", active ? "opacity-100" : "opacity-0")}
                  strokeWidth={1.8}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
