import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { NavLinks } from "@/components/layout/navbar/nav-links";
import { MobileMenu } from "@/components/layout/navbar/mobile-menu";
import { ThemeToggle } from "@/components/layout/navbar/theme-toggle";

/**
 * Global site header. A server component shell — only the pieces that
 * need interactivity (NavLinks' active-route check, MobileMenu,
 * ThemeToggle) are client components, keeping the navbar's own JS
 * footprint minimal.
 *
 * `sticky` + `backdrop-blur` keeps navigation reachable on long pages
 * without a heavier scroll-listener implementation.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="relative flex h-16 items-center justify-between py-4">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight"
        >
          Codexa
        </Link>

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden md:inline-flex">
            <Link href="/contact">Start a project</Link>
          </Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
