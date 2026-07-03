import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Corner rounding — defaults to the system's large radius. */
  rounded?: "lg" | "xl" | "2xl";
}

/**
 * Glassmorphism surface — frosted, translucent, blurred backdrop. Needs
 * something behind it (a gradient, image, or colored section) to read as
 * glass; flat on a plain background. Used sparingly: floating nav bars,
 * feature callouts over imagery, stat overlays — not as a default card
 * background.
 */
export function GlassPanel({ rounded = "2xl", className, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass",
        rounded === "lg" && "rounded-lg",
        rounded === "xl" && "rounded-xl",
        rounded === "2xl" && "rounded-2xl",
        className,
      )}
      {...props}
    />
  );
}
