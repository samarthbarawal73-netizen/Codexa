import type { Metadata } from "next";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your information.`,
  path: "/legal/privacy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <Section spacing="lg" className="pt-20 md:pt-28">
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">Last updated: July 2026</p>
        </div>

        <div className="flex flex-col gap-6 text-muted-foreground">
          <p>
            This is placeholder legal copy. Replace it with a policy drafted
            or reviewed by qualified legal counsel before {siteConfig.name}{" "}
            goes live — this text is a structural stand-in only, not legal
            advice.
          </p>
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Information we collect
            </h2>
            <p>
              Information you submit through our contact form (name, email,
              company, and project details), and standard analytics data
              about how visitors use this site.
            </p>
          </div>
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              How we use it
            </h2>
            <p>
              To respond to inquiries, scope potential projects, and improve
              this website. We do not sell personal information to third
              parties.
            </p>
          </div>
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Contact
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-primary underline-offset-4 hover:underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
