"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import { zh } from "@/lib/i18n/zh";

const ORDER = ["system", "light", "dark"] as const;
type Mode = (typeof ORDER)[number];

const LABEL: Record<Mode, string> = {
  system: "跟随系统",
  light: "亮色",
  dark: "暗色",
};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const current: Mode = (mounted ? (theme as Mode) : "system") ?? "system";
  const Icon = current === "light" ? Sun : current === "dark" ? Moon : Monitor;

  function cycle() {
    const i = ORDER.indexOf(current);
    setTheme(ORDER[(i + 1) % ORDER.length]);
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={zh.nav.toggleTheme}
      title={`${zh.nav.toggleTheme}：${LABEL[current]}`}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:bg-surface-2 hover:text-fg",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.7} />
    </button>
  );
}
