import { cn } from "@/lib/utils";

const colsMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
  12: "grid-cols-4 sm:grid-cols-8 lg:grid-cols-12",
} as const;

const gapMap = {
  none: "gap-0",
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
} as const;

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Column count at the largest breakpoint — responsive steps are built in. */
  cols?: keyof typeof colsMap;
  gap?: keyof typeof gapMap;
}

/**
 * The site's grid primitive. Encapsulates the responsive breakpoint
 * pattern (1 col mobile → N cols desktop) so feature components request
 * an outcome ("cols={3}") instead of re-deriving the same sm:/lg:
 * breakpoint logic in every section.
 */
export function Grid({ cols = 3, gap = "md", className, ...props }: GridProps) {
  return <div className={cn("grid", colsMap[cols], gapMap[gap], className)} {...props} />;
}

/** Spans a cell across multiple columns — e.g. a featured card in a Grid cols={3}. */
export function GridItem({
  span,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { span?: 2 | 3 | 4 }) {
  const spanClass = span === 2 ? "sm:col-span-2" : span === 3 ? "lg:col-span-3" : span === 4 ? "lg:col-span-4" : undefined;
  return <div className={cn(spanClass, className)} {...props} />;
}
