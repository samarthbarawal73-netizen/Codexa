import type { LucideIcon } from "lucide-react";
import { Clock, ShieldCheck, Users, Zap } from "lucide-react";

export interface Differentiator {
  icon: LucideIcon;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
}

export const differentiators: Differentiator[] = [
  {
    icon: Users,
    title: "Senior-only team",
    description:
      "Every engagement is staffed by people who've shipped before, not routed through juniors learning on your budget.",
    metric: "8yrs",
    metricLabel: "Avg. team experience",
  },
  {
    icon: Zap,
    title: "Weeks, not quarters",
    description:
      "Tight scoping and a bias toward shipping means you see working product early, and often.",
    metric: "6wks",
    metricLabel: "Avg. time to first release",
  },
  {
    icon: ShieldCheck,
    title: "Fixed-fee delivery",
    description:
      "Scope and price are locked before work starts. No surprise change orders, no scope creep billed hourly.",
    metric: "0",
    metricLabel: "Budget overruns in 2025",
  },
  {
    icon: Clock,
    title: "Built to last",
    description:
      "We hand off documented, owned codebases — and stay on for the roadmap, not just the launch.",
    metric: "24mo",
    metricLabel: "Avg. client partnership",
  },
];
