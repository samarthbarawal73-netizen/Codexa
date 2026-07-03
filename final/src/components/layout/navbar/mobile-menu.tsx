"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NavLinks } from "@/components/layout/navbar/nav-links";
import { siteConfig } from "@/config/site";

/**
 * Slide-down mobile navigation panel, shown below the `md` breakpoint
 * (see navbar.tsx). Owns its own open/close state — the Navbar stays
 * unaware of it, so this can be swapped for a shadcn <Sheet> later
 * without touching navbar.tsx.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X /> : <Menu />}
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-border bg-background"
          >
            <div className="flex flex-col gap-8 px-4 py-8 sm:px-6">
              <NavLinks
                orientation="vertical"
                onNavigate={() => setOpen(false)}
              />
              <Button asChild size="lg" onClick={() => setOpen(false)}>
                <Link href="/contact">Start a project</Link>
              </Button>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-sm text-muted-foreground"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
