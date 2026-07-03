import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const sizeMap = {
  sm: "size-8 [&_svg]:size-4",
  md: "size-11 [&_svg]:size-5",
  lg: "size-14 [&_svg]:size-6",
} as const;

const toneMap = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  neutral: "bg-secondary text-secondary-foreground",
  inverted: "bg-background/10 text-background",
} as const;

interface IconBadgeProps {
  icon: LucideIcon;
  size?: keyof typeof sizeMap;
  tone?: keyof typeof toneMap;
  className?: string;
}

/**
 * The system's icon container. lucide-react icons are never dropped
 * directly onto a page unstyled — they're wrapped in one of these so
 * every icon across the site shares the same sizing and tone scale.
 * (Services section renders one of these per service, for example.)
 */
export function IconBadge({ icon: Icon, size = "md", tone = "primary", className }: IconBadgeProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl transition-colors",
        sizeMap[size],
        toneMap[tone],
        className,
      )}
    >
      <Icon aria-hidden />
    </div>
  );
}
