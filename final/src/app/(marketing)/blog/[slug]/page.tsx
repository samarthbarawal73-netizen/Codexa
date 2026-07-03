import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) return buildMetadata({ title: "Blog", path: "/blog" });

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  const morePosts = blogPosts.filter((entry) => entry.slug !== slug).slice(0, 2);

  return (
    <>
      <Section spacing="lg" className="pt-20 md:pt-28">
        <AnimatedReveal className="mx-auto flex max-w-2xl flex-col gap-6">
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" /> All posts
          </Link>
          <Badge variant="outline" className="w-fit">
            {post.category}
          </Badge>
          <h1 className="text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            {post.title}
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{post.author}</span>
            <span aria-hidden>·</span>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden>·</span>
            <span>{post.readTime}</span>
          </div>
        </AnimatedReveal>
      </Section>

      <Section spacing="lg" className="pt-0">
        <AnimatedReveal className="mx-auto flex max-w-2xl flex-col gap-6">
          {post.content.map((paragraph, index) => (
            <p key={index} className="text-lg leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </AnimatedReveal>
      </Section>

      <Section background="muted" spacing="lg">
        <Eyebrow className="mb-8">More from the blog</Eyebrow>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {morePosts.map((entry) => (
            <Link
              key={entry.slug}
              href={`/blog/${entry.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 hover-lift"
            >
              <Badge variant="outline" className="w-fit">
                {entry.category}
              </Badge>
              <h3 className="font-display font-semibold group-hover:text-primary">
                {entry.title}
              </h3>
              <p className="text-sm text-muted-foreground">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section spacing="lg">
        <AnimatedReveal className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card p-10 text-center sm:p-16">
          <h2 className="max-w-xl text-display font-semibold leading-[var(--text-display--line-height)] text-balance">
            Have a project in mind?
          </h2>
          <Button asChild size="lg" className="hover-glow group">
            <Link href="/contact">
              Get in touch
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </AnimatedReveal>
      </Section>
    </>
  );
}
