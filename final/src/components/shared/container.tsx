import { cn } from "@/lib/utils";

const sizeMap = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
  full: "max-w-none",
} as const;

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: keyof typeof sizeMap;
}

/**
 * The single horizontal-rhythm primitive for the whole site. Every
 * section's content should sit inside a <Container>, never a raw div with
 * ad-hoc max-w-* / px-* classes — that's what keeps 100+ pages visually
 * aligned to the same grid without a design review catching drift.
 */
export function Container({ size = "default", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeMap[size], className)}
      {...props}
    />
  );
}
