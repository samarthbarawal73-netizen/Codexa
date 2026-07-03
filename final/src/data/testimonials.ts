export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Codexa scoped the project in a week and shipped a working v1 in six. No agency we'd worked with before moved at that pace without cutting corners.",
    name: "Priya Nandan",
    role: "VP Product",
    company: "Northwind",
    initials: "PN",
  },
  {
    quote:
      "They think like engineers and designers at once. The handoff was the cleanest codebase our internal team has inherited from any outside partner.",
    name: "Marcus Webb",
    role: "CTO",
    company: "Vertex Labs",
    initials: "MW",
  },
  {
    quote:
      "We came in for a redesign and left with a genuinely better product strategy. Codexa pushed back on scope in ways that saved us months.",
    name: "Elena Ruiz",
    role: "Founder & CEO",
    company: "Halcyon",
    initials: "ER",
  },
  {
    quote:
      "Fixed-fee, on time, zero surprise invoices. For a team that ships this well, that's rarer than it should be.",
    name: "Tom Achebe",
    role: "Head of Growth",
    company: "Ferro & Co.",
    initials: "TA",
  },
];
