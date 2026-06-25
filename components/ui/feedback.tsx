import * as React from "react";
import { CheckCircle2, XCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "valid" | "invalid" | "info" | "warning" | "muted";

const toneText: Record<Tone, string> = {
  valid: "text-success",
  invalid: "text-danger",
  info: "text-accent",
  warning: "text-warning",
  muted: "text-muted",
};

const toneChip: Record<Tone, string> = {
  valid: "bg-success-soft text-success",
  invalid: "bg-danger-soft text-danger",
  info: "bg-accent-soft text-fg",
  warning: "bg-warning-soft text-warning",
  muted: "bg-surface-2 text-muted",
};

const icons: Record<Tone, React.ElementType> = {
  valid: CheckCircle2,
  invalid: XCircle,
  info: Info,
  warning: AlertTriangle,
  muted: Info,
};

/** 小状态徽章（有效 / 无效 / 信息）。 */
export function StatusBadge({
  tone,
  children,
  icon = true,
  className,
}: {
  tone: Tone;
  children: React.ReactNode;
  icon?: boolean;
  className?: string;
}) {
  const Icon = icons[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        toneChip[tone],
        className,
      )}
    >
      {icon && <Icon className={cn("size-3.5", toneText[tone])} />}
      {children}
    </span>
  );
}

/** 提示框（多用于错误信息）。 */
export function Callout({
  tone = "invalid",
  title,
  children,
  className,
}: {
  tone?: Tone;
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const Icon = icons[tone];
  const ring: Record<Tone, string> = {
    valid: "border-success/25 bg-success-soft",
    invalid: "border-danger/25 bg-danger-soft",
    info: "border-accent/25 bg-accent-soft",
    warning: "border-warning/25 bg-warning-soft",
    muted: "border-border bg-surface-2",
  };
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13px] leading-relaxed",
        ring[tone],
        className,
      )}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", toneText[tone])} />
      <div className="min-w-0 flex-1">
        {title && <div className="font-medium text-fg">{title}</div>}
        {children && (
          <div className={cn(title ? "mt-0.5" : null, "text-muted")}>{children}</div>
        )}
      </div>
    </div>
  );
}
