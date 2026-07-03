import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { IconBadge } from "@/components/shared/icon-badge";
import { GradientText } from "@/components/shared/gradient-text";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { processSteps } from "@/data/process";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Brand, product design, web and mobile development, growth, and AI automation — complete digital solutions under one roof.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>Services</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Every capability a growing business needs, under{" "}
            <GradientText>one roof</GradientText>.
          </h1>
          <p className="max-w-2xl text-balance text-lg text-muted-foreground">
            From brand and product design to engineering, growth, and AI
            automation — we scope, staff, and deliver every phase as one
            accountable team, so nothing falls through the cracks between
            vendors.
          </p>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg" className="pt-0">
        <div className="flex flex-col divide-y divide-border border-y border-border">
          {services.map((service, index) => (
            <AnimatedReveal key={service.title} delay={index * 0.04}>
              <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-12">
                <IconBadge icon={service.icon} size="lg" />
                <div className="flex flex-col gap-3">
                  <h2 className="font-display text-2xl font-semibold">{service.title}</h2>
                  <p className="max-w-2xl text-muted-foreground">{service.description}</p>
                </div>
                <ul className="flex flex-col gap-2 md:min-w-[220px]">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-primary" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Section>

      <Section background="muted" spacing="lg">
        <AnimatedReveal className="mb-14 flex max-w-xl flex-col gap-4">
          <Eyebrow>How an engagement runs</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            From first call to shipped product
          </h2>
        </AnimatedReveal>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <AnimatedReveal key={step.index} delay={index * 0.06} className="flex flex-col gap-3">
              <span className="font-mono text-sm text-primary">{step.index}</span>
              <h3 className="font-display text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
              <span className="mt-auto text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {step.duration}
              </span>
            </AnimatedReveal>
          ))}
        </div>
      </Section>

      <Section spacing="lg">
        <AnimatedReveal className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card p-10 text-center sm:p-16">
          <h2 className="max-w-xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Not sure which services you need?
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Tell us what you&apos;re trying to build — we&apos;ll scope the
            right mix during a free discovery call.
          </p>
          <Button asChild size="lg" className="hover-glow group">
            <Link href="/contact">
              Book a discovery call
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </AnimatedReveal>
      </Section>
    </>
  );
}
