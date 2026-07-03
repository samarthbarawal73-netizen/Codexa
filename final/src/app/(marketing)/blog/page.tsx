import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Grid } from "@/components/shared/grid";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Notes on product design, engineering, growth, and AI automation from the team at Codexa.",
  path: "/blog",
});

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>Blog</Eyebrow>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Notes on building good digital products
          </h1>
          <p className="max-w-2xl text-balance text-lg text-muted-foreground">
            Practical writing on design, engineering, growth, and AI —
            from the team actually doing the work.
          </p>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg" className="pt-0">
        <Grid cols={2} gap="lg">
          {blogPosts.map((post, index) => (
            <AnimatedReveal key={post.slug} delay={index * 0.06}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <Card variant="interactive" className="flex h-full flex-col">
                  <CardContent className="flex flex-1 flex-col gap-4 p-8">
                    <Badge variant="outline" className="w-fit">
                      {post.category}
                    </Badge>
                    <h2 className="font-display text-xl font-semibold leading-snug">
                      {post.title}
                    </h2>
                    <p className="flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                    <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                      <span>{post.author}</span>
                      <span aria-hidden>·</span>
                      <span>{formatDate(post.date)}</span>
                      <span aria-hidden>·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </AnimatedReveal>
          ))}
        </Grid>
      </Section>
    </>
  );
}
