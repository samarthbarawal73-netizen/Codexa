import type { Metadata } from "next";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Grid } from "@/components/shared/grid";
import { GradientText } from "@/components/shared/gradient-text";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/data/stats";
import { teamMembers, companyValues } from "@/data/team";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Codexa is a senior-only digital product agency. Meet the team and the values that shape how we work with clients worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>About Codexa</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            We exist to make growing a digital business{" "}
            <GradientText>simpler</GradientText>, not just possible.
          </h1>
          <p className="max-w-2xl text-balance text-lg text-muted-foreground">
            Codexa was founded on a simple frustration: businesses shouldn&apos;t
            need five different vendors — a branding studio, a dev shop, a
            growth consultant, and an AI startup — to build one good product.
            We put design, engineering, growth, and AI automation under one
            accountable roof, so founders and teams can focus on running
            their business instead of managing agencies.
          </p>
        </AnimatedReveal>

        <Grid cols={4} gap="lg" className="mt-16 border-t border-border pt-10">
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-3xl font-semibold sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </Grid>
      </Section>

      <Section background="muted" spacing="lg">
        <AnimatedReveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <Eyebrow>Our mission</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Simplify technology. Deliver work clients can be proud of.
          </h2>
          <p className="text-balance text-muted-foreground">
            Whether you&apos;re a startup shipping your first product, a
            creator building an audience, or an enterprise team modernizing
            legacy systems — our mission doesn&apos;t change: fewer vendors,
            higher quality, and outcomes you can measure.
          </p>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg">
        <AnimatedReveal className="mb-14 flex max-w-xl flex-col gap-4">
          <Eyebrow>What we believe</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            How we work
          </h2>
        </AnimatedReveal>
        <Grid cols={2} gap="lg">
          {companyValues.map((value, index) => (
            <AnimatedReveal key={value.title} delay={index * 0.06}>
              <Card>
                <CardContent className="flex flex-col gap-2 p-8">
                  <h3 className="font-display text-lg font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </AnimatedReveal>
          ))}
        </Grid>
      </Section>

      <Section background="muted" spacing="lg">
        <AnimatedReveal className="mb-14 flex max-w-xl flex-col gap-4">
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            The people setting the bar
          </h2>
        </AnimatedReveal>
        <Grid cols={4} gap="lg">
          {teamMembers.map((member, index) => (
            <AnimatedReveal key={member.name} delay={index * 0.06}>
              <div className="flex flex-col gap-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-semibold text-primary">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display font-semibold">{member.name}</h3>
                  <p className="mb-2 text-sm text-primary">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </Grid>
      </Section>

      <Section spacing="lg">
        <AnimatedReveal className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card p-10 text-center sm:p-16">
          <h2 className="max-w-xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Want to work with a team like this?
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
