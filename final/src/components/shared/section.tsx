import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

const backgroundMap = {
  default: "bg-background",
  muted: "bg-muted",
  inverted: "bg-foreground text-background",
} as const;

const spacingMap = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-32",
} as const;

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  background?: keyof typeof backgroundMap;
  spacing?: keyof typeof spacingMap;
  /** Set false when a section needs full-bleed content (e.g. a media strip). */
  container?: boolean;
  containerSize?: React.ComponentProps<typeof Container>["size"];
  /** Anchor id for in-page nav / deep links, e.g. "#services". */
  id?: string;
  /** Render as a different landmark element — e.g. "footer" for <Footer>. */
  as?: "section" | "footer" | "div";
}

/**
 * The reusable page-section layout. Every marketing page is built by
 * stacking <Section> blocks — this is the one place vertical rhythm
 * (padding) and background treatment are decided, so pages compose
 * consistently instead of every page inventing its own spacing.
 */
export function Section({
  background = "default",
  spacing = "md",
  container = true,
  containerSize,
  as = "section",
  className,
  children,
  ...props
}: SectionProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(backgroundMap[background], spacingMap[spacing], className)}
      {...props}
    >
      {container ? <Container size={containerSize}>{children}</Container> : children}
    </Tag>
  );
}
