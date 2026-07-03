/**
 * Site-wide constants. Anything that could plausibly appear in more than
 * one place (metadata, footer, structured data, share cards) is defined
 * here once. When Codexa's URL, socials, or tagline change, this is the
 * only file that needs to change.
 */
export const siteConfig = {
  name: "Codexa",
  title: "Codexa — Digital Product & Brand Agency",
  description:
    "Codexa is a digital agency that designs and engineers products, brands, and experiences for ambitious companies.",
  url: "https://www.codexa.com",
  ogImage: "https://www.codexa.com/images/og-default.jpg",
  links: {
    twitter: "@codexa",
    linkedin: "https://www.linkedin.com/company/codexa",
    github: "https://github.com/codexa",
    instagram: "https://www.instagram.com/codexa",
  },
  contact: {
    email: "hello@codexa.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
