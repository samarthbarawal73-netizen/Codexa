"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/config/nav";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  className?: string;
  /** Renders as a vertical stack for the mobile menu instead of a row. */
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
}

/**
 * Renders src/config/nav.ts as links, sharing "active route" logic between
 * the desktop Navbar and the MobileMenu. Only mainNav ever needs to
 * change — this component never does.
 */
export function NavLinks({
  className,
  orientation = "horizontal",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex",
        orientation === "horizontal" ? "items-center gap-8" : "flex-col gap-6",
        className,
      )}
      aria-label="Primary"
    >
      {mainNav.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive ? "text-primary" : "text-foreground/80",
              orientation === "vertical" && "text-xl",
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
