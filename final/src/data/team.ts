export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dara Okonkwo",
    role: "Co-founder & CEO",
    bio: "Previously led product at two Series B startups before starting Codexa to fix how agencies and clients work together.",
    initials: "DO",
  },
  {
    name: "Sam Whitfield",
    role: "Co-founder & Head of Engineering",
    bio: "Ex-staff engineer at a hyperscaler. Sets the technical bar for every engagement and still reviews every pull request personally.",
    initials: "SW",
  },
  {
    name: "Naomi Reyes",
    role: "Head of Design",
    bio: "A decade in product design across fintech and healthcare. Believes the best interface is the one nobody notices.",
    initials: "NR",
  },
  {
    name: "Idris Bello",
    role: "Head of Growth",
    bio: "Built and sold a technical SEO consultancy before joining Codexa to run the growth and AI practice.",
    initials: "IB",
  },
];

export interface CompanyValue {
  title: string;
  description: string;
}

export const companyValues: CompanyValue[] = [
  {
    title: "One accountable team",
    description:
      "No handoffs between a strategy shop and a build shop. The people who scope your project are the ones who ship it.",
  },
  {
    title: "Senior by default",
    description:
      "Every engagement is staffed by people who've shipped comparable work before — not junior staff learning on your budget.",
  },
  {
    title: "Say no on purpose",
    description:
      "We turn down work that isn't a fit for our team or your stage. A wrong-fit project costs more than an honest no.",
  },
  {
    title: "Ship, then learn",
    description:
      "Real usage data beats another round of internal debate. We get working software in front of real users as early as we responsibly can.",
  },
];
