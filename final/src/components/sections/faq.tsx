import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq";

/**
 * FAQ section. Single-open accordion (type="single", collapsible) keeps
 * the section scannable — reading one full answer at a time rather than
 * a wall of expanded text.
 */
export function Faq() {
  return (
    <Section spacing="lg" id="faq" containerSize="narrow">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <AnimatedReveal className="flex flex-col items-center gap-4">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Frequently asked
          </h2>
        </AnimatedReveal>
      </div>

      <AnimatedReveal delay={0.1}>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedReveal>
    </Section>
  );
}
