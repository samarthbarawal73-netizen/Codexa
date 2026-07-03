"use client";

import { useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds for one full loop — lower is faster. */
  duration?: number;
  reverse?: boolean;
}

/**
 * Infinite horizontal scroll strip. Renders the children twice back-to-back
 * and animates a translateX loop in pure CSS (see the `marquee` keyframes
 * in globals.css) — no per-frame JS, so it stays smooth and cheap even on
 * low-power devices. Falls back to a static row when reduced motion is
 * requested. Reused by both TrustedCompanies and Technologies sections.
 */
export function Marquee({ children, className, duration = 30, reverse = false }: MarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-x-12 gap-y-6", className)}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
    >
      <div
        className="flex shrink-0 items-center gap-12 pr-12 [animation:var(--marquee-direction)_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={
          {
            "--marquee-duration": `${duration}s`,
            "--marquee-direction": reverse ? "marquee-reverse" : "marquee",
          } as React.CSSProperties
        }
      >
        {children}
      </div>
      <div
        aria-hidden
        className="flex shrink-0 items-center gap-12 pr-12 [animation:var(--marquee-direction)_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={
          {
            "--marquee-duration": `${duration}s`,
            "--marquee-direction": reverse ? "marquee-reverse" : "marquee",
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
