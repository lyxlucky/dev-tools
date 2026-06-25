"use client";

import * as React from "react";
import { Menu, Search, X } from "lucide-react";

import { zh } from "@/lib/i18n/zh";
import { Sidebar, SidebarContent } from "./sidebar";
import { CommandPalette } from "./command-palette";
import { Wordmark } from "./wordmark";
import { ThemeToggle } from "./theme-toggle";
import { PaletteProvider } from "./palette-context";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const openPalette = React.useCallback(() => setPaletteOpen(true), []);

  // 全局 ⌘K / Ctrl+K 打开命令面板
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-dvh">
      <Sidebar onOpenPalette={() => setPaletteOpen(true)} />

      {/* 移动端顶栏 */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-bg/80 px-4 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="打开菜单"
            className="-ml-2 inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
          >
            <Menu className="size-5" />
          </button>
          <Wordmark />
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label={zh.nav.search}
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
          >
            <Search className="size-5" />
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* 移动端抽屉 */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-hidden
            tabIndex={-1}
            onClick={() => setDrawerOpen(false)}
            className="animate-fade absolute inset-0 cursor-default bg-black/55"
          />
          <div className="animate-drawer absolute inset-y-0 left-0 w-[280px] max-w-[82vw] border-r border-border bg-surface shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="关闭菜单"
              className="absolute right-2 top-4 inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-5" />
            </button>
            <SidebarContent
              onOpenPalette={() => {
                setDrawerOpen(false);
                setPaletteOpen(true);
              }}
              onNavigate={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* 主内容区 */}
      <main className="min-h-dvh pt-14 lg:pl-[260px] lg:pt-0">
        <PaletteProvider open={openPalette}>{children}</PaletteProvider>
      </main>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}
