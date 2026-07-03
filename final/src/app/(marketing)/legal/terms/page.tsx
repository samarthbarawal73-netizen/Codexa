import type { Metadata } from "next";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `The terms governing use of the ${siteConfig.name} website.`,
  path: "/legal/terms",
  noIndex: true,
});

export default function TermsOfServicePage() {
  return (
    <Section spacing="lg" className="pt-20 md:pt-28">
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)]">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground">Last updated: July 2026</p>
        </div>

        <div className="flex flex-col gap-6 text-muted-foreground">
          <p>
            This is placeholder legal copy. Replace it with terms drafted
            or reviewed by qualified legal counsel before {siteConfig.name}{" "}
            goes live — this text is a structural stand-in only, not legal
            advice.
          </p>
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Use of this site
            </h2>
            <p>
              This website is provided for informational purposes about{" "}
              {siteConfig.name}&apos;s services. Content may change without
              notice.
            </p>
          </div>
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Engagements
            </h2>
            <p>
              Any actual project engagement is governed by a separate signed
              agreement between {siteConfig.name} and the client, not by
              this website.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
