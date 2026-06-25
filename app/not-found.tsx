import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { zh } from "@/lib/i18n/zh";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="font-mono text-7xl font-semibold tracking-tight text-accent">404</div>
      <h1 className="mt-4 text-xl font-semibold text-fg">没有这个工具</h1>
      <p className="mt-2 text-sm text-muted">
        你访问的页面不存在，或对应的工具尚未上线。
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
      >
        <ArrowLeft className="size-4" />
        {zh.nav.backHome}
      </Link>
    </div>
  );
}
