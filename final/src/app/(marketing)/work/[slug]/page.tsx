import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioItems } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const gradientMap = {
  violet: "bg-gradient-brand",
  coral: "bg-[linear-gradient(135deg,var(--palette-coral)_0%,#ffb199_100%)]",
  ink: "bg-[linear-gradient(135deg,var(--palette-ink)_0%,#3a3f56_100%)]",
  slate: "bg-[linear-gradient(135deg,var(--palette-slate)_0%,#9aa0b8_100%)]",
} as const;

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((entry) => entry.slug === slug);
  if (!item) return buildMetadata({ title: "Work", path: "/work" });

  return buildMetadata({
    title: `${item.client} — ${item.title}`,
    description: item.summary,
    path: `/work/${item.slug}`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const item = portfolioItems.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const currentIndex = portfolioItems.findIndex((entry) => entry.slug === slug);
  const next = portfolioItems[(currentIndex + 1) % portfolioItems.length];

  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="flex flex-col gap-6">
          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" /> All work
          </Link>
          <Eyebrow>
            {item.client} · {item.year}
          </Eyebrow>
          <h1 className="max-w-3xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            {item.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {item.services.map((service) => (
              <Badge key={service} variant="outline">
                {service}
              </Badge>
            ))}
          </div>
        </AnimatedReveal>

        <div
          className={cn(
            "mt-10 h-64 w-full rounded-2xl sm:h-96",
            gradientMap[item.gradient],
          )}
          aria-hidden
        />
      </Section>

      <Section spacing="lg" className="pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[2fr_1fr]">
          <AnimatedReveal className="flex flex-col gap-10">
            <div>
              <h2 className="mb-3 font-display text-xl font-semibold">Overview</h2>
              <p className="text-muted-foreground">{item.summary}</p>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-semibold">The challenge</h2>
              <p className="text-muted-foreground">{item.challenge}</p>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-semibold">Our approach</h2>
              <p className="text-muted-foreground">{item.approach}</p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1} className="flex h-fit flex-col gap-6 rounded-2xl border border-border bg-card p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Timeline
              </p>
              <p className="font-display font-semibold">{item.timeline}</p>
            </div>
            <div className="flex flex-col gap-4 border-t border-border pt-6">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Results
              </p>
              {item.results.map((result) => (
                <div key={result.label}>
                  <div className="font-display text-2xl font-semibold text-primary">
                    {result.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{result.label}</div>
                </div>
              ))}
            </div>
          </AnimatedReveal>
        </div>
      </Section>

      <Section background="muted" spacing="lg">
        <AnimatedReveal className="flex flex-col items-center gap-6 text-center">
          <Eyebrow>Next case study</Eyebrow>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col items-center gap-2"
          >
            <h2 className="max-w-xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance group-hover:text-primary">
              {next.title}
            </h2>
            <span className="inline-flex items-center gap-2 text-sm text-primary">
              View case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg">
        <AnimatedReveal className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card p-10 text-center sm:p-16">
          <h2 className="max-w-xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Want an outcome like this?
          </h2>
          <Button asChild size="lg" className="hover-glow group">
            <Link href="/contact">
              Start a project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </AnimatedReveal>
      </Section>
    </>
  );
}
