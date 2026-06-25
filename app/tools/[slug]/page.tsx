import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";

import { CATEGORIES, TOOLS, getTool } from "@/lib/registry";
import { zh } from "@/lib/i18n/zh";

// slug → 工具组件 的映射。
// 为了可靠性，这里直接静态导入全部 8 个（实现都很小），只有本路由会打包它们；
// 首页与侧边栏仅用 registry 元数据，保持轻量。
import JsonFormatter from "@/components/tools/json-formatter";
import YamlTool from "@/components/tools/yaml-tool";
import RegexTester from "@/components/tools/regex-tester";
import Base64Tool from "@/components/tools/base64-tool";
import UrlCodec from "@/components/tools/url-codec";
import JwtDecoder from "@/components/tools/jwt-decoder";
import CronTool from "@/components/tools/cron-tool";
import TimestampTool from "@/components/tools/timestamp-tool";

const TOOL_UI: Record<string, React.ComponentType> = {
  "json-format": JsonFormatter,
  yaml: YamlTool,
  regex: RegexTester,
  base64: Base64Tool,
  url: UrlCodec,
  jwt: JwtDecoder,
  cron: CronTool,
  timestamp: TimestampTool,
};

type Params = Promise<{ slug: string }>;

// 静态导出：仅导出 registry 中的 slug，未知 slug 走 404
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "未找到工具 · DevKit" };
  return {
    title: `${tool.name} · ${zh.app.name}`,
    description: tool.tagline,
  };
}

export default async function ToolPage({ params }: { params: Params }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const ToolComponent = TOOL_UI[slug];

  if (!tool || !ToolComponent) notFound();

  const category = CATEGORIES.find((c) => c.id === tool.category);
  const Icon = tool.icon;

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      {/* 面包屑 */}
      <nav className="mb-6 flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/" className="transition-colors hover:text-fg">
          {zh.app.name}
        </Link>
        <ChevronRight className="size-3.5 text-faint" />
        <span>{category?.name}</span>
      </nav>

      {/* 工具头部（服务端渲染，利于 SEO） */}
      <header className="mb-8 flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent shadow-sm">
          <Icon className="size-6" strokeWidth={1.6} />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold tracking-tight text-fg">{tool.name}</h1>
          <p className="mt-1 text-[15px] text-muted">{tool.tagline}</p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted sm:inline-flex">
          <ShieldCheck className="size-3.5 text-success" />
          {zh.nav.privacy}
        </span>
      </header>

      {/* 工具主体（客户端组件） */}
      <ToolComponent />
    </div>
  );
}
