import type { Metadata, Viewport } from "next";

import { Providers } from "@/components/providers/providers";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata, buildOrganizationJsonLd } from "@/lib/seo";

import "@/app/globals.css";

/**
 * Root layout. Deliberately minimal — no Navbar/Footer here. Those live
 * in app/(marketing)/layout.tsx so that future route groups with a
 * different shell (e.g. an app/(app) client dashboard, or a bare
 * app/(auth) flow) don't inherit marketing chrome they don't want.
 *
 * This file owns exactly three things: the <html>/<body> shell, global
 * fonts + providers, and site-wide metadata/structured data.
 */
export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e16" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontVariables} font-body`}>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
