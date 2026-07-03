"use client";

import { ArrowUp } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

/**
 * Bottom bar of the footer: copyright + back-to-top. Isolated as its own
 * client component (for the scroll handler) so the rest of the footer —
 * and the whole marketing layout — can stay server-rendered.
 */
export function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
      <p className="text-xs text-muted-foreground">
        © {year} {siteConfig.name}. All rights reserved.
      </p>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="text-xs"
      >
        Back to top <ArrowUp className="size-3.5" />
      </Button>
    </div>
  );
}
