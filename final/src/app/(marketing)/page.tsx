import type { Metadata } from "next";

import {
  Cta,
  Faq,
  Hero,
  Portfolio,
  Process,
  Services,
  Technologies,
  Testimonials,
  TrustedCompanies,
  WhyCodexa,
} from "@/components/sections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  description:
    "Codexa is a senior-only digital product agency — brand, design, web, mobile, growth, and AI, delivered by one accountable team.",
  path: "/",
});

/**
 * Homepage. Pure composition — every section is self-contained and
 * reusable (see src/components/sections), so this file's only job is
 * ordering them. Reordering or removing a section on a future page is a
 * one-line change here, never a rewrite of the section itself.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Services />
      <WhyCodexa />
      <Process />
      <Portfolio />
      <Testimonials />
      <Technologies />
      <Faq />
      <Cta />
    </>
  );
}
