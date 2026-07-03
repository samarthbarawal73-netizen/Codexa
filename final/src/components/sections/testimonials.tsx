import { Quote } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/testimonials";

/**
 * Testimonials grid. Avatars are initials in a brand-colored badge rather
 * than fabricated headshots — accurate, and consistent with the rest of
 * the design system's restraint.
 */
export function Testimonials() {
  return (
    <Section background="muted" spacing="lg" id="testimonials">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <AnimatedReveal className="flex flex-col items-center gap-4">
          <Eyebrow>Client stories</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            What it's like to work with us
          </h2>
        </AnimatedReveal>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <AnimatedReveal key={testimonial.name} delay={index * 0.06}>
            <Card className="hover-lift h-full bg-card">
              <CardContent className="flex h-full flex-col gap-6 p-8">
                <Quote className="size-6 text-primary" aria-hidden />
                <p className="flex-1 text-balance text-base leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-semibold text-primary">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedReveal>
        ))}
      </div>
    </Section>
  );
}
