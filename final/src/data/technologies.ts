export interface Technology {
  name: string;
  category: string;
}

/** Typographic badges rather than brand marks — avoids reproducing third-party logos. */
export const technologies: Technology[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "GraphQL", category: "API" },
  { name: "Figma", category: "Design" },
  { name: "Swift", category: "Mobile" },
  { name: "Kotlin", category: "Mobile" },
  { name: "AWS", category: "Infrastructure" },
  { name: "Docker", category: "Infrastructure" },
];
