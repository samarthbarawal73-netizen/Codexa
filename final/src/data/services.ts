import type { LucideIcon } from "lucide-react";
import { Boxes, LineChart, Palette, Rocket, Smartphone, Sparkles } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  capabilities: string[];
}

export const services: Service[] = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Positioning, naming, and visual systems that make a company recognizable before anyone reads a word.",
    capabilities: ["Brand strategy", "Visual identity", "Design systems"],
  },
  {
    icon: Boxes,
    title: "Product Design",
    description:
      "Interfaces engineered for clarity first — research, IA, and UI work that holds up under real usage.",
    capabilities: ["UX research", "Interface design", "Prototyping"],
  },
  {
    icon: Rocket,
    title: "Web Development",
    description:
      "Fast, accessible, SEO-sound builds on modern frameworks — shipped by engineers, not templated.",
    capabilities: ["Next.js & React", "Headless CMS", "Performance"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native-feel iOS and Android products, from first sketch through App Store submission and beyond.",
    capabilities: ["iOS & Android", "React Native", "App Store growth"],
  },
  {
    icon: LineChart,
    title: "Growth & SEO",
    description:
      "Technical SEO, content architecture, and conversion work that compounds instead of decaying.",
    capabilities: ["Technical SEO", "Content systems", "CRO"],
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Practical AI features — search, assistants, automation — scoped to real user problems, not novelty.",
    capabilities: ["LLM features", "Workflow automation", "Data pipelines"],
  },
];
