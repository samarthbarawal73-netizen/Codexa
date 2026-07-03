import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { differentiators } from "@/data/why-codexa";

/**
 * "Why Codexa" — four differentiators paired with a real metric each, so
 * the claims read as evidence rather than marketing adjectives.
 */
export function WhyCodexa() {
  return (
    <Section background="muted" spacing="lg" id="why-codexa">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <AnimatedReveal className="flex flex-col items-center gap-4">
          <Eyebrow>Why Codexa</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Built differently from a typical agency
          </h2>
        </AnimatedReveal>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((item, index) => {
          const Icon = item.icon;
          return (
            <AnimatedReveal
              key={item.title}
              delay={index * 0.08}
              className="flex flex-col gap-4 bg-background p-8"
            >
              <Icon className="size-6 text-primary" aria-hidden />
              <div>
                <div className="font-display text-2xl font-semibold">{item.metric}</div>
                <div className="text-xs text-muted-foreground">{item.metricLabel}</div>
              </div>
              <div>
                <h3 className="mb-1 font-display text-base font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </AnimatedReveal>
          );
        })}
      </div>
    </Section>
  );
}
