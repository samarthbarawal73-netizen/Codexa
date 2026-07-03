import { cn } from "@/lib/utils";

/**
 * Loading placeholder for async content (case-study images, avatars,
 * text lines). Uses a shimmer animation defined in globals.css — reach
 * for this instead of a blank space or spinner wherever content streams
 * in, to keep perceived performance high.
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      aria-hidden
      {...props}
    />
  );
}

export { Skeleton };
