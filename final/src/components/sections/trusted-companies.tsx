import { Marquee } from "@/components/shared/marquee";
import { Section } from "@/components/shared/section";
import { trustedCompanies } from "@/data/trusted-companies";

/**
 * Trust strip — an infinite-scroll marquee of client wordmarks beneath the
 * hero. Reusable: swap the data array to reuse this exact section on a
 * case-study or about page.
 */
export function TrustedCompanies() {
  return (
    <Section spacing="sm" container={false} aria-label="Companies we've worked with">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Trusted by teams building what's next
      </p>
      <Marquee duration={28}>
        {trustedCompanies.map((name) => (
          <span
            key={name}
            className="shrink-0 font-display text-2xl font-medium text-muted-foreground/60 transition-colors hover:text-foreground"
          >
            {name}
          </span>
        ))}
      </Marquee>
    </Section>
  );
}
