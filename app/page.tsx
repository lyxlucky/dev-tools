import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { groupedTools, TOOLS } from "@/lib/registry";
import { zh } from "@/lib/i18n/zh";
import { HeroSearch } from "@/components/home/hero-search";

export default function HomePage() {
  const groups = groupedTools();
  let cardIndex = 0;

  return (
    <div className="relative">
      {/* hero 背景纹理 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-grid mask-fade" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        {/* Hero */}
        <section className="max-w-2xl">
          <div className="animate-fade inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur">
            <span className="pulse-dot size-1.5 rounded-full bg-accent" />
            {zh.home.heroKicker}
          </div>

          <h1 className="animate-rise mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl">
            {zh.home.heroTitleA}
            <br />
            <span className="relative">
              {zh.home.heroTitleB}
              <span className="absolute -bottom-1 left-0 h-3 w-full -skew-x-6 bg-accent/25" />
            </span>
          </h1>

          <p
            className="animate-rise mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
            style={{ animationDelay: "60ms" }}
          >
            {zh.home.heroSub}
          </p>

          <div className="animate-rise mt-7" style={{ animationDelay: "120ms" }}>
            <HeroSearch />
          </div>
        </section>

        {/* 目录 */}
        <section className="mt-16 space-y-12">
          {groups.map(({ category, tools }) => (
            <div key={category.id}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                  {category.name}
                </h2>
                <span className="font-mono text-xs text-faint">
                  {String(tools.length).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((t) => {
                  const Icon = t.icon;
                  const delay = `${cardIndex++ * 35}ms`;
                  return (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      style={{ animationDelay: delay }}
                      className="animate-rise group relative flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lg hover:shadow-black/5"
                    >
                      <div className="flex items-start justify-between">
                        <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent transition-colors group-hover:border-accent/40">
                          <Icon className="size-5" strokeWidth={1.7} />
                        </span>
                        <ArrowUpRight className="size-4 text-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                      </div>
                      <div>
                        <h3 className="font-medium text-fg">{t.name}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted truncate-2">
                          {t.tagline}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <span>{zh.footer.localOnly}</span>
          <span className="font-mono">
            {zh.home.toolCount(TOOLS.length)} · {zh.footer.builtWith}
          </span>
        </footer>
      </div>
    </div>
  );
}
