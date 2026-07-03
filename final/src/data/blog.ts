export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-most-redesigns-fail",
    title: "Why most redesigns fail before design even starts",
    excerpt:
      "The most common cause of a failed redesign isn't bad visual design — it's skipping the research that tells you what to redesign.",
    category: "Product Design",
    author: "Naomi Reyes",
    date: "2026-05-12",
    readTime: "6 min read",
    content: [
      "Most redesign requests we hear start the same way: \"it looks dated.\" That's a real problem, but it's rarely the actual problem — and treating it as the brief is how redesigns end up shipping a fresh coat of paint over the same broken workflows.",
      "Before any interface work starts, we want to know what people are actually trying to do, where they're getting stuck today, and which of those sticking points are costing the business money — in support tickets, drop-off, or churn. That's a research phase, not a design phase, and skipping it is the single biggest predictor of a redesign that ships and moves no metrics at all.",
      "The teams that get this right treat the first two weeks of a redesign as diagnostic, not decorative. They come out of it with a short list of specific workflows to fix, not a mood board. The visual refresh happens on top of that — and it's usually a much smaller, more confident effort than anyone expected going in.",
      "If you're scoping a redesign internally, the test we'd suggest is simple: can you name the three workflows this redesign needs to improve, and how you'll measure whether it worked? If not, that's the work to do before a single screen gets designed.",
    ],
  },
  {
    slug: "fixed-fee-vs-hourly",
    title: "Why we quote fixed fees, not hourly rates",
    excerpt:
      "Hourly billing quietly rewards slower work. Here's how fixed-fee, phase-based pricing changes the incentives for both sides.",
    category: "Working With Us",
    author: "Dara Okonkwo",
    date: "2026-04-03",
    readTime: "4 min read",
    content: [
      "Hourly billing has a structural problem that has nothing to do with anyone's intentions: it pays the same rate whether a team solves your problem efficiently or takes twice as long doing it. Even well-meaning teams respond to that incentive eventually.",
      "We price every engagement as a fixed fee per phase, quoted after a short paid discovery period once scope is genuinely clear. That means the total cost is known before either side commits to the build, and our incentive is to solve the problem well and move on — not to keep the clock running.",
      "This isn't free for us — it means we have to actually get scoping right, and we occasionally eat the cost of an estimate that ran long. We think that's the correct place for that risk to sit: with the team that's supposed to be the expert, not with the client who's trusting us to be one.",
    ],
  },
  {
    slug: "shipping-ai-features-that-matter",
    title: "Shipping AI features users actually want to use twice",
    excerpt:
      "A lot of AI features get used once out of curiosity and never again. The difference is almost always scope, not model quality.",
    category: "AI & Automation",
    author: "Idris Bello",
    date: "2026-03-18",
    readTime: "7 min read",
    content: [
      "Almost every product team we talk to has shipped at least one AI feature that got a spike of curiosity usage and then flatlined. The postmortem conversation almost never lands on model quality — it lands on scope.",
      "The AI features that get used repeatedly tend to share one trait: they're aimed at a specific, recurring task the user already had, not a new capability invented because the technology made it possible. \"Summarize this thread I read every morning\" beats \"chat with your data\" nearly every time, because it replaces a task instead of adding a new interaction pattern to learn.",
      "Our process for scoping an AI feature starts with the same question we'd ask about any feature: what is the user doing right now, manually, that this replaces or shortens? If we can't answer that concretely, we push back on the feature regardless of how capable the underlying model is.",
      "The unglamorous part — good default prompts, sensible fallbacks when the model is uncertain, and being honest in the UI about what the system doesn't know — matters more to repeat usage than which model is behind it.",
    ],
  },
  {
    slug: "technical-seo-still-matters",
    title: "Technical SEO still decides who wins organic search",
    excerpt:
      "Content strategy gets the attention, but for most sites, technical debt is the actual ceiling on organic growth.",
    category: "Growth",
    author: "Idris Bello",
    date: "2026-02-09",
    readTime: "5 min read",
    content: [
      "Content strategy is the fun part of SEO to talk about, so it gets most of the attention in team meetings. But on nearly every legacy platform we've audited, the actual ceiling on organic growth is technical: slow render times, duplicate or thin category pages, and internal linking that reflects the org chart instead of search intent.",
      "None of this is exotic work. It's mostly patient, unglamorous fixing — consolidating duplicate URLs, rebuilding templates for Core Web Vitals, restructuring internal links around what people search for rather than how the product catalog is organized internally.",
      "The payoff is real, though, and compounding: fixing the technical foundation doesn't just lift existing content, it makes every piece of new content published afterward perform better than it would have on the old platform.",
    ],
  },
];
