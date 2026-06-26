"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search } from "lucide-react";

import { groupedTools } from "@/lib/registry";
import { getTool } from "@/lib/registry";
import { useToolUsage } from "@/lib/hooks/use-tool-usage";
import { zh } from "@/lib/i18n/zh";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const groups = groupedTools();
  const { recent, favorites } = useToolUsage();
  const quickGroups = [
    { label: "收藏", slugs: favorites },
    { label: "最近使用", slugs: recent },
  ]
    .map((group) => ({
      label: group.label,
      tools: group.slugs.map((slug) => getTool(slug)).filter((tool) => !!tool),
    }))
    .filter((group) => group.tools.length > 0);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  function go(slug: string) {
    onOpenChange(false);
    router.push(`/tools/${slug}`);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label={zh.nav.commandPalette}
    >
      <button
        aria-hidden
        tabIndex={-1}
        onClick={() => onOpenChange(false)}
        className="animate-fade absolute inset-0 cursor-default bg-black/55 backdrop-blur-[2px]"
      />
      <Command
        loop
        label={zh.nav.commandPalette}
        className="animate-rise relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-faint" />
          <Command.Input
            autoFocus
            placeholder={zh.nav.searchPlaceholder}
            className="w-full bg-transparent py-4 text-[15px] text-fg placeholder:text-faint focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">
            esc
          </kbd>
        </div>

        <Command.List className="max-h-[min(56vh,380px)] overflow-auto overscroll-contain p-2">
          <Command.Empty className="py-12 text-center text-sm text-faint">
            {zh.nav.noResult}
          </Command.Empty>

          {quickGroups.map(({ label, tools }) => (
            <Command.Group
              key={label}
              heading={label}
              className="mb-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
            >
              {tools.map((t) => {
                const Icon = t.icon;
                return (
                  <Command.Item
                    key={`${label}-${t.slug}`}
                    value={`${label} ${t.name} ${t.keywords.join(" ")}`}
                    onSelect={() => go(t.slug)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-fg data-[selected=true]:bg-surface-2"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-muted">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="font-medium">{t.name}</span>
                    <span className="ml-auto hidden truncate text-xs text-faint sm:block">
                      {t.tagline}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          ))}

          {groups.map(({ category, tools }) => (
            <Command.Group
              key={category.id}
              heading={category.name}
              className="mb-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
            >
              {tools.map((t) => {
                const Icon = t.icon;
                return (
                  <Command.Item
                    key={t.slug}
                    value={`${t.name} ${t.keywords.join(" ")}`}
                    onSelect={() => go(t.slug)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-fg data-[selected=true]:bg-surface-2"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-muted">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="font-medium">{t.name}</span>
                    <span className="ml-auto hidden truncate text-xs text-faint sm:block">
                      {t.tagline}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          ))}
        </Command.List>
      </Command>
    </div>
  );
}
