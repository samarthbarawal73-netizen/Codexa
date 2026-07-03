import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { portfolioItems } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Work",
  description:
    "Case studies from Codexa's work with fintech, SaaS, marketplace, and e-commerce clients — real products, real outcomes.",
  path: "/work",
});

const gradientMap = {
  violet: "bg-gradient-brand",
  coral: "bg-[linear-gradient(135deg,var(--palette-coral)_0%,#ffb199_100%)]",
  ink: "bg-[linear-gradient(135deg,var(--palette-ink)_0%,#3a3f56_100%)]",
  slate: "bg-[linear-gradient(135deg,var(--palette-slate)_0%,#9aa0b8_100%)]",
} as const;

export default function WorkPage() {
  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>Our work</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Real products, real outcomes
          </h1>
          <p className="max-w-2xl text-balance text-lg text-muted-foreground">
            A selection of engagements across fintech, SaaS, marketplaces, and
            e-commerce — every one shipped by the same senior team you&apos;d
            work with.
          </p>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg" className="pt-0">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioItems.map((item, index) => (
            <AnimatedReveal key={item.slug} delay={index * 0.06}>
              <Link
                href={`/work/${item.slug}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card hover-lift"
              >
                <div
                  className={cn(
                    "relative flex h-56 items-end justify-between overflow-hidden p-6",
                    gradientMap[item.gradient],
                  )}
                >
                  <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                    {item.category}
                  </span>
                  <ArrowUpRight className="size-6 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {item.client} · {item.year}
                    </p>
                    <h2 className="font-display text-lg font-semibold leading-snug">
                      {item.title}
                    </h2>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-xl font-semibold text-primary">
                      {item.result}
                    </div>
                    <div className="text-xs text-muted-foreground">{item.resultLabel}</div>
                  </div>
                </div>
              </Link>
            </AnimatedReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
