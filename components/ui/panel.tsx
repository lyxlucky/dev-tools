import * as React from "react";
import { cn } from "@/lib/utils";

/** 带边框的面板容器（输入 / 输出 / 选项区共用）。 */
export function Panel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-surface",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** 面板头部：左侧小标签（等宽大写），右侧动作区。 */
export function PanelHeader({
  label,
  children,
  className,
}: {
  label: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border px-3",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
        {label}
      </div>
      <div className="flex shrink-0 items-center gap-0.5">{children}</div>
    </div>
  );
}

/** 可编辑代码输入区。 */
export const CodeTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function CodeTextarea({ className, id, name, ...props }, ref) {
  const reactId = React.useId();
  const fieldId = id ?? `code-input-${reactId.replace(/:/g, "")}`;

  return (
    <textarea
      ref={ref}
      id={fieldId}
      name={name ?? fieldId}
      spellCheck={false}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      className={cn(
        "w-full flex-1 resize-none bg-transparent px-4 py-3.5 font-mono text-[13px] leading-[1.7] text-fg placeholder:text-faint focus:outline-none",
        className,
      )}
      {...props}
    />
  );
});

/** 只读代码输出区；空值时显示占位提示。 */
export function CodeOutput({
  value,
  placeholder,
  className,
  children,
}: {
  value?: string;
  placeholder?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  if (children) {
    return (
      <div className={cn("flex-1 overflow-auto px-4 py-3.5", className)}>
        {children}
      </div>
    );
  }
  if (!value) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-faint">
        {placeholder}
      </div>
    );
  }
  return (
    <pre
      className={cn(
        "flex-1 overflow-auto px-4 py-3.5 font-mono text-[13px] leading-[1.7] text-fg",
        className,
      )}
    >
      {value}
    </pre>
  );
}

/** 两栏布局：移动端纵向堆叠，md+ 并排。 */
export function SplitPanes({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2", className)}>
      {children}
    </div>
  );
}
