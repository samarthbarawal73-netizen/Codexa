import { cn } from "@/lib/utils";

/**
 * Applies the brand gradient to inline text. Reserve for one phrase per
 * page — a gradient-text hero word, not whole paragraphs — so it reads
 * as emphasis rather than decoration.
 */
export function GradientText({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("gradient-text", className)} {...props} />;
}
