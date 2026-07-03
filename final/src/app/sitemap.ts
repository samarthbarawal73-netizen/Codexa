import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { portfolioItems } from "@/data/portfolio";
import { blogPosts } from "@/data/blog";

/**
 * Sitemap entry point. Static routes are hand-listed; dynamic routes
 * (case studies, blog posts) are mapped from their data sources so a new
 * entry in src/data/portfolio.ts or src/data/blog.ts is picked up
 * automatically without touching this file. Next.js serves this at
 * /sitemap.xml automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/work", "/blog", "/contact", "/careers"];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const workEntries: MetadataRoute.Sitemap = portfolioItems.map((item) => ({
    url: `${siteConfig.url}/work/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...workEntries, ...blogEntries];
}
