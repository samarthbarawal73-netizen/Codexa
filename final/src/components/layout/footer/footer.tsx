import { Section } from "@/components/shared/section";
import { FooterColumns } from "@/components/layout/footer/footer-columns";
import { FooterBottom } from "@/components/layout/footer/footer-bottom";

/**
 * Global site footer. Composed the same way navbar.tsx is: a simple
 * server-rendered shell (via <Section>) around focused sub-components.
 */
export function Footer() {
  return (
    <Section as="footer" background="muted" spacing="sm" id="site-footer">
      <FooterColumns />
      <FooterBottom />
    </Section>
  );
}
