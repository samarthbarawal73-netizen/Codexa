import { cn } from "@/lib/utils";

interface GradientBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Only paint the gradient border on hover, rather than always-on. */
  hoverOnly?: boolean;
  rounded?: "lg" | "xl" | "2xl";
}

/**
 * A one-pixel brand-gradient border around any content, achieved with a
 * padding trick (gradient background + inset solid background) rather
 * than `border-image`, which Safari handles inconsistently with
 * border-radius. The Stripe/Linear "featured card" treatment — reserve
 * for one or two emphasis moments per page, not every card.
 */
export function GradientBorder({
  hoverOnly = false,
  rounded = "2xl",
  className,
  children,
  ...props
}: GradientBorderProps) {
  const radiusClass = rounded === "lg" ? "rounded-lg" : rounded === "xl" ? "rounded-xl" : "rounded-2xl";

  return (
    <div
      className={cn(
        "group/gradient-border relative bg-gradient-brand p-px transition-opacity duration-300",
        radiusClass,
        hoverOnly && "bg-border hover:bg-[image:var(--gradient-brand)]",
        className,
      )}
      {...props}
    >
      <div className={cn("h-full w-full bg-card", radiusClass)}>{children}</div>
    </div>
  );
}
