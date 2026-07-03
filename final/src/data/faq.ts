export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "How long does a typical engagement take?",
    answer:
      "Most projects run 6–12 weeks from kickoff to launch, depending on scope. Discovery (1–2 weeks) sets a fixed timeline before any build work begins, so you know the schedule up front rather than finding out as it slips.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Fixed-fee per project phase, quoted after discovery once scope is clear. We don't bill hourly and we don't do open-ended retainers for net-new build work — you know the total cost before committing.",
  },
  {
    question: "Do you work with early-stage startups or only larger companies?",
    answer:
      "Both. Roughly half our active engagements are pre-Series B. What matters is that scope is well-defined enough to fix a price and timeline against — we'll tell you honestly if a project needs more discovery first.",
  },
  {
    question: "Who actually works on our project?",
    answer:
      "A small senior pod — typically one designer, one or two engineers, and a project lead — assigned for the full engagement. No rotating juniors, no offshore handoff partway through.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You own the codebase and all assets outright. Many clients move into a lighter ongoing partnership for iteration and support; that's optional, month-to-month, and never required to get your handoff.",
  },
  {
    question: "Can you work with our existing design system or codebase?",
    answer:
      "Yes — a large share of our work is extending an existing product rather than greenfield builds. We audit what's there during discovery and tell you plainly what's worth keeping.",
  },
];
