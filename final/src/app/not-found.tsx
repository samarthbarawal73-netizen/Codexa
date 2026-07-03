import Link from "next/link";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Button } from "@/components/ui/button";

/**
 * Global 404. Next.js renders this automatically for any unmatched route
 * at any depth, so it doesn't need to live inside (marketing) — but since
 * it's the only content on the page, it renders its own minimal chrome
 * rather than assuming the marketing Navbar/Footer are present.
 */
export default function NotFound() {
  return (
    <Section spacing="lg" className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </Section>
  );
}
