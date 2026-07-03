import { cn } from "@/lib/utils";

interface GradientAuraProps {
  className?: string;
  /** Where the glow sits relative to its positioned parent. */
  position?: "top" | "top-left" | "top-right" | "center";
}

const positionMap = {
  top: "top-0 left-1/2 -translate-x-1/2",
  "top-left": "-top-24 -left-24",
  "top-right": "-top-24 -right-24",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
} as const;

/**
 * Decorative blurred radial-gradient "glow" — the ambient light source
 * behind hero sections and glass panels, the way Linear/Stripe use a
 * soft color bloom instead of a flat background. Purely decorative:
 * absolutely positioned, aria-hidden, never carries content.
 *
 * Usage: wrap the target section in `relative overflow-hidden` and drop
 * this in as the first child.
 */
export function GradientAura({ className, position = "top" }: GradientAuraProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 h-[36rem] w-[36rem] rounded-full opacity-70 blur-3xl",
        positionMap[position],
        className,
      )}
      style={{ background: "var(--gradient-radial-glow)" }}
    />
  );
}
