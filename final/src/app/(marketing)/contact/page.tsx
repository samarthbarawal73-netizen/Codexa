import type { Metadata } from "next";
import { Mail, Clock, MapPin } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { IconBadge } from "@/components/shared/icon-badge";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Tell Codexa about your project — design, development, AI automation, or growth. We reply within one business day.",
  path: "/contact",
});

const contactPoints = [
  {
    icon: Mail,
    title: "Email us",
    detail: siteConfig.contact.email,
  },
  {
    icon: Clock,
    title: "Response time",
    detail: "Within one business day",
  },
  {
    icon: MapPin,
    title: "Working worldwide",
    detail: "Remote-first, all time zones",
  },
];

export default function ContactPage() {
  return (
    <Section spacing="lg" className="pt-20 md:pt-28">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.2fr]">
        <AnimatedReveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <Eyebrow>Get in touch</Eyebrow>
            <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
              Let&apos;s build something that compounds
            </h1>
            <p className="max-w-md text-balance text-muted-foreground">
              Tell us about your project and we&apos;ll get back to you
              within one business day with next steps — usually a short
              discovery call.
            </p>
          </div>

          <div className="flex flex-col gap-6 border-t border-border pt-8">
            {contactPoints.map((point) => (
              <div key={point.title} className="flex items-start gap-4">
                <IconBadge icon={point.icon} />
                <div>
                  <p className="font-medium">{point.title}</p>
                  <p className="text-sm text-muted-foreground">{point.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.1} className="rounded-3xl border border-border bg-card p-8 sm:p-10">
          <ContactForm />
        </AnimatedReveal>
      </div>
    </Section>
  );
}
