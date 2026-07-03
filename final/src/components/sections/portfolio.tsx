import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Button } from "@/components/ui/button";
import { portfolioItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const gradientMap = {
  violet: "bg-gradient-brand",
  coral: "bg-[linear-gradient(135deg,var(--palette-coral)_0%,#ffb199_100%)]",
  ink: "bg-[linear-gradient(135deg,var(--palette-ink)_0%,#3a3f56_100%)]",
  slate: "bg-[linear-gradient(135deg,var(--palette-slate)_0%,#9aa0b8_100%)]",
} as const;

/**
 * Portfolio / case-study grid. Each tile is a link to a future case-study
 * route (/work/[slug]) — the route doesn't exist yet, but the section is
 * fully wired so adding it later is a routing change, not a section
 * rewrite. Thumbnails are art-directed gradients (per src/data/portfolio.ts),
 * not stand-in placeholder boxes.
 */
export function Portfolio() {
  return (
    <Section spacing="lg" id="work">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <AnimatedReveal className="flex max-w-xl flex-col gap-4">
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Real products, real outcomes
          </h2>
        </AnimatedReveal>
        <AnimatedReveal delay={0.1}>
          <Button asChild variant="outline" className="hover-lift">
            <Link href="/work">
              View all work <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </AnimatedReveal>
      </div>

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
                    {item.client}
                  </p>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>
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
  );
}
