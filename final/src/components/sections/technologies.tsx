import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Marquee } from "@/components/shared/marquee";
import { Badge } from "@/components/ui/badge";
import { technologies } from "@/data/technologies";

/**
 * Technology stack strip. Reverse-direction marquee gives visual rhythm
 * against the TrustedCompanies marquee above without feeling repetitive.
 */
export function Technologies() {
  return (
    <Section spacing="md" id="technologies">
      <AnimatedReveal className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 text-center">
        <Eyebrow>The stack</Eyebrow>
        <h2 className="text-title font-semibold leading-[var(--text-title--line-height)]">
          Tools chosen for the problem, not the résumé
        </h2>
      </AnimatedReveal>

      <Marquee duration={34} reverse>
        {technologies.map((tech) => (
          <Badge key={tech.name} variant="outline" className="shrink-0 py-1.5 text-sm normal-case tracking-normal">
            {tech.name}
          </Badge>
        ))}
      </Marquee>
    </Section>
  );
}
