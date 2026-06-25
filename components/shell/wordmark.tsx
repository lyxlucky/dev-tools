import Link from "next/link";
import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { zh } from "@/lib/i18n/zh";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-7 items-center justify-center rounded-[8px] bg-accent text-accent-fg shadow-sm",
        className,
      )}
    >
      <Terminal className="size-[15px]" strokeWidth={2.5} />
    </span>
  );
}

export function Wordmark({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label={zh.app.name}
    >
      <Logo className="transition-transform duration-200 group-hover:scale-105" />
      <span className="text-[15px] font-semibold tracking-tight text-fg">
        {zh.app.name}
      </span>
    </Link>
  );
}
