export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  duration: string;
}

/** A genuine sequence — order carries information, so numbering is earned here. */
export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "Stakeholder interviews, competitive audit, and technical scoping to define what's actually worth building.",
    duration: "1–2 weeks",
  },
  {
    index: "02",
    title: "Design",
    description:
      "Information architecture through high-fidelity UI, validated with real users before a line of code ships.",
    duration: "2–4 weeks",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Engineering in short, demoable sprints — you see progress weekly, not at the end of a black box.",
    duration: "4–10 weeks",
  },
  {
    index: "04",
    title: "Launch",
    description:
      "Staged rollout, performance and accessibility audits, analytics instrumentation, and a go-live runbook.",
    duration: "1 week",
  },
  {
    index: "05",
    title: "Grow",
    description:
      "Post-launch iteration on real usage data — the roadmap gets sharper once actual users are in the product.",
    duration: "Ongoing",
  },
];
