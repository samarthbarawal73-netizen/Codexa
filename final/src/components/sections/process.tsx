import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { processSteps } from "@/data/process";

/**
 * Process timeline. A real sequence — discovery genuinely precedes
 * design, which precedes build — so numbered steps and a connecting line
 * encode true information here, not decoration.
 */
export function Process() {
  return (
    <Section spacing="lg" id="process">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <AnimatedReveal className="flex flex-col items-center gap-4">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Five stages, one accountable team
          </h2>
        </AnimatedReveal>
      </div>

      <ol className="relative mx-auto flex max-w-3xl flex-col gap-12">
        <div
          className="absolute left-[15px] top-2 h-[calc(100%-2rem)] w-px bg-border sm:left-[19px]"
          aria-hidden
        />
        {processSteps.map((step, index) => (
          <AnimatedReveal
            key={step.index}
            as="li"
            delay={index * 0.06}
            className="relative flex gap-6 pl-10 sm:gap-8 sm:pl-14"
          >
            <span
              className="absolute left-0 top-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-mono text-xs font-semibold text-primary sm:size-10"
              aria-hidden
            >
              {step.index}
            </span>
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div className="max-w-md">
                <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </div>
              <span className="shrink-0 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                {step.duration}
              </span>
            </div>
          </AnimatedReveal>
        ))}
      </ol>
    </Section>
  );
}
