"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

import { groupedTools } from "@/lib/registry";
import { getTool } from "@/lib/registry";
import { useToolUsage } from "@/lib/hooks/use-tool-usage";
import { zh } from "@/lib/i18n/zh";
import { cn } from "@/lib/utils";
import { Wordmark } from "./wordmark";
import { ThemeToggle } from "./theme-toggle";
import { FontSelect } from "./font-select";

function isActive(pathname: string, slug: string) {
  return pathname === `/tools/${slug}` || pathname === `/tools/${slug}/`;
}

export function SidebarContent({
  onOpenPalette,
  onNavigate,
}: {
  onOpenPalette: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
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

  function renderToolList(tools: NonNullable<ReturnType<typeof getTool>>[]) {
    return (
      <ul className="space-y-0.5">
        {tools.map((t) => {
          const active = isActive(pathname, t.slug);
          const Icon = t.icon;
          return (
            <li key={t.slug}>
              <Link
                href={`/tools/${t.slug}`}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                  active ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2/60 hover:text-fg",
                )}
              >
                {active && (
                  <span className="absolute -left-1 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-accent" />
                )}
                <Icon
                  className={cn(
                    "size-4 shrink-0 transition-colors",
                    active ? "text-accent" : "text-faint group-hover:text-muted",
                  )}
                  strokeWidth={1.8}
                />
                <span className="truncate">{t.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Wordmark onClick={onNavigate} />
      </div>

      <div className="px-3">
        <button
          type="button"
          onClick={onOpenPalette}
          className="flex w-full items-center gap-2.5 rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-[13px] text-faint transition-colors hover:border-border-strong hover:text-muted"
        >
          <Search className="size-4" />
          <span>{zh.nav.search}工具…</span>
          <kbd className="ml-auto rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint">
            ⌘K
          </kbd>
        </button>
      </div>

      <nav className="mt-5 flex-1 overflow-y-auto px-3 pb-4">
        {quickGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <div className="px-2.5 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">
              {group.label}
            </div>
            {renderToolList(group.tools)}
          </div>
        ))}

        {groups.map(({ category, tools }) => (
          <div key={category.id} className="mb-5">
            <div className="px-2.5 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">
              {category.name}
            </div>
            {renderToolList(tools)}
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border px-3 py-3">
        <div className="mb-2 flex items-center gap-2">
          <FontSelect />
        </div>
        <div className="flex items-center justify-between">
          <span className="px-1.5 text-[11px] leading-tight text-faint">
            {zh.nav.privacy}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-border bg-surface/55 backdrop-blur-xl lg:block">
      <SidebarContent onOpenPalette={onOpenPalette} />
    </aside>
  );
}
