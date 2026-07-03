import type { FooterSection, NavItem, SocialLink } from "@/types";
import { Github, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Primary navigation. The Navbar and MobileMenu both render from this
 * single array, so adding/removing/reordering a top-level page is a
 * one-line change that updates desktop nav, mobile nav, and (later)
 * breadcrumbs consistently.
 */
export const mainNav: NavItem[] = [
  { title: "Work", href: "/work" },
  { title: "Services", href: "/services" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

/**
 * Footer link groups. Structured as sections so the footer scales
 * cleanly — adding a new section (e.g. "Legal", "Careers") means adding
 * one object here, not touching footer-columns.tsx.
 */
export const footerNav: FooterSection[] = [
  {
    title: "Agency",
    items: [
      { title: "About", href: "/about" },
      { title: "Careers", href: "/careers" },
      { title: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Work",
    items: [
      { title: "Case Studies", href: "/work" },
      { title: "Services", href: "/services" },
    ],
  },
  {
    title: "Legal",
    items: [
      { title: "Privacy Policy", href: "/legal/privacy" },
      { title: "Terms of Service", href: "/legal/terms" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.links.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: Linkedin },
  { label: "Twitter", href: `https://twitter.com/${siteConfig.links.twitter.replace("@", "")}`, icon: Twitter },
];
