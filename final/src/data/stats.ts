export interface Stat {
  value: string;
  label: string;
}

/** Hero proof points. Numbers as strings so "98%" / "40+" render as-typed. */
export const heroStats: Stat[] = [
  { value: "120+", label: "Products shipped" },
  { value: "$280M+", label: "Client funding raised" },
  { value: "98%", label: "Client retention" },
  { value: "9d", label: "Avg. discovery to kickoff" },
];
