import type { LucideIcon } from "lucide-react";

/** A single link in the primary navigation. */
export interface NavItem {
  title: string;
  href: string;
  description?: string;
}

/** A titled group of links rendered as one footer column. */
export interface FooterSection {
  title: string;
  items: NavItem[];
}

/** An external/social link, e.g. in the footer brand column. */
export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}
