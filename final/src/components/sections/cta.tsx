import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/**
 * Closing call-to-action. High-contrast inverted section so it reads as
 * the page's final beat before the footer, not just another block.
 */
export function Cta() {
  return (
    <Section background="inverted" spacing="lg" id="contact-cta" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-radial-glow)] opacity-60"
        aria-hidden
      />
      <AnimatedReveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
          Have a project worth building right?
        </h2>
        <p className="text-balance text-background/70">
          Tell us what you're building. We'll respond within one business
          day with next steps — no discovery call required to get an
          honest read on scope.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="accent" className="hover-lift group">
            <Link href="/contact">
              Start a project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-background/30 text-background hover:bg-background/10"
          >
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          </Button>
        </div>
      </AnimatedReveal>
    </Section>
  );
}
