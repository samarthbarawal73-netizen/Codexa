import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: "We're not hiring publicly right now, but we're always open to hearing from senior talent.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <Section spacing="lg" className="pt-20 md:pt-28">
      <AnimatedReveal className="mx-auto flex max-w-2xl flex-col items-start gap-6">
        <Eyebrow>Careers</Eyebrow>
        <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
          We hire senior, and we hire rarely
        </h1>
        <p className="text-balance text-muted-foreground">
          Codexa stays deliberately small — every engagement is staffed by
          people who&apos;ve shipped comparable work before, so we&apos;re
          not always hiring. When we do open a role, it&apos;s posted here
          first. If that sounds like your kind of team, we&apos;d still love
          to hear from you.
        </p>
        <Button asChild size="lg" className="hover-glow group">
          <Link href={`mailto:${siteConfig.contact.email}`}>
            Say hello
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </AnimatedReveal>
    </Section>
  );
}
