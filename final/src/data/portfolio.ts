export interface PortfolioResult {
  value: string;
  label: string;
}

export interface PortfolioItem {
  slug: string;
  client: string;
  category: string;
  title: string;
  result: string;
  resultLabel: string;
  /** Named gradient token consumed by the section's CSS — see portfolio.tsx. */
  gradient: "violet" | "coral" | "ink" | "slate";
  /** Case-study detail fields — consumed by /work/[slug]. */
  year: string;
  services: string[];
  timeline: string;
  summary: string;
  challenge: string;
  approach: string;
  results: PortfolioResult[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "northwind-banking",
    client: "Northwind",
    category: "Fintech · Product Design & Web",
    title: "Redesigning a banking dashboard used by 40,000 SMBs",
    result: "+31%",
    resultLabel: "Task completion rate",
    gradient: "violet",
    year: "2025",
    services: ["Product Design", "Web Development"],
    timeline: "10 weeks",
    summary:
      "Northwind's SMB banking dashboard had grown organically for six years into a dense, jargon-heavy tool that support tickets revealed most customers couldn't self-serve in. We rebuilt the core workflows around what business owners actually do weekly — not everything the platform can technically do.",
    challenge:
      "Support volume for \"how do I...\" tickets had grown faster than the customer base. Discovery interviews showed most users only used 4 of the dashboard's 30+ features, but couldn't find those 4 quickly because they were flattened into one uniform navigation.",
    approach:
      "We ran a card-sort and task-analysis study with 22 active customers, restructured the information architecture around three real jobs (pay, get paid, reconcile), and rebuilt the front end in Next.js with a component system the internal team could extend without design review for every new screen.",
    results: [
      { value: "+31%", label: "Task completion rate" },
      { value: "-42%", label: "\"How do I\" support tickets" },
      { value: "2.1s", label: "Median dashboard load time" },
    ],
  },
  {
    slug: "vertex-labs-launch",
    client: "Vertex Labs",
    category: "SaaS · Brand & Web Development",
    title: "Brand and site for a Series A dev-tools launch",
    result: "3.2x",
    resultLabel: "Signup conversion",
    gradient: "coral",
    year: "2025",
    services: ["Brand Identity", "Web Development"],
    timeline: "7 weeks",
    summary:
      "Vertex Labs needed a brand and marketing site that could credibly sit in front of the developers they were trying to hire and sell to — ready before their Series A announcement, not after.",
    challenge:
      "The existing brand read as generic SaaS: default blue, stock illustration, no point of view. For a dev-tools audience that reflexively distrusts marketing gloss, that was actively working against them.",
    approach:
      "We built the identity around Vertex's actual technical differentiation — real terminal captures and architecture diagrams as the primary visual language instead of illustration — then shipped a static-generated marketing site optimized for Core Web Vitals and technical SEO from day one.",
    results: [
      { value: "3.2x", label: "Signup conversion vs. old site" },
      { value: "98", label: "Lighthouse performance score" },
      { value: "6 wks", label: "Brand + site, kickoff to launch" },
    ],
  },
  {
    slug: "halcyon-marketplace",
    client: "Halcyon",
    category: "Marketplace · Mobile App",
    title: "Two-sided marketplace app, built and shipped in 9 weeks",
    result: "180K",
    resultLabel: "Downloads in 90 days",
    gradient: "ink",
    year: "2024",
    services: ["Product Design", "Mobile Apps"],
    timeline: "9 weeks",
    summary:
      "Halcyon's founder came to us with a validated idea and a launch date already announced to early supporters. We designed and built both sides of the marketplace — buyer and seller apps — against a fixed, non-negotiable timeline.",
    challenge:
      "Two-sided marketplaces fail most often by launching a seller experience nobody wants to use, which starves the buyer side of inventory. We had nine weeks to get both right, not just one.",
    approach:
      "We prioritized the seller onboarding flow first, prototyped it with five real prospective sellers before writing a line of production code, then built both apps in React Native against a shared design system so buyer and seller experiences stayed visually and behaviorally consistent.",
    results: [
      { value: "180K", label: "Downloads in 90 days" },
      { value: "1,400+", label: "Active sellers at 90 days" },
      { value: "4.7★", label: "Average App Store rating" },
    ],
  },
  {
    slug: "ferro-co-commerce",
    client: "Ferro & Co.",
    category: "E-commerce · Growth & SEO",
    title: "Technical SEO overhaul for a legacy retail platform",
    result: "+140%",
    resultLabel: "Organic traffic, 6 months",
    gradient: "slate",
    year: "2024",
    services: ["Growth & SEO", "Web Development"],
    timeline: "12 weeks",
    summary:
      "Ferro & Co. had strong organic rankings a decade ago and had been losing ground to competitors ever since, on a legacy platform nobody wanted to touch. We diagnosed and fixed the technical debt that was quietly capping their growth.",
    challenge:
      "Years of accumulated redirects, duplicate category pages, and render-blocking scripts had pushed real-world load times past 6 seconds on mobile — well past where Google, and customers, tolerate it.",
    approach:
      "We ran a full technical and content audit, rebuilt the category and product templates for crawl efficiency and Core Web Vitals, and restructured the site's internal linking around actual search intent rather than the internal merchandising hierarchy.",
    results: [
      { value: "+140%", label: "Organic traffic in 6 months" },
      { value: "-68%", label: "Mobile page load time" },
      { value: "+56%", label: "Organic revenue, 6 months" },
    ],
  },
];
