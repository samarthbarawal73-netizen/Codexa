import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
}

/**
 * Small label placed above a section heading (e.g. "OUR PROCESS",
 * "02 / SERVICES"). Set in the mono utility face — the one place that
 * font is used for its literal purpose: marking something as system
 * metadata rather than editorial copy.
 */
export function Eyebrow({ children, icon: Icon, className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-primary",
        className,
      )}
    >
      {Icon ? <Icon className="size-3.5" aria-hidden /> : null}
      {children}
    </div>
  );
}
