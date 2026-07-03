import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

/**
 * Single source of truth for page <head> metadata. Every route calls this
 * instead of hand-rolling a Metadata object, so title templates, Open
 * Graph, Twitter cards, and canonical URLs stay consistent across a
 * 100+ page site. Override only what a specific page needs.
 *
 * Usage in a route file:
 *   export const metadata = buildMetadata({
 *     title: "Services",
 *     description: "What Codexa builds, for whom, and how.",
 *     path: "/services",
 *   });
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  noIndex = false,
}: BuildMetadataOptions = {}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.name }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
      creator: siteConfig.links.twitter,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Organization JSON-LD, injected once in the root layout so every page
 * (and Google) understands who Codexa is. Extend with additional schema
 * types (Article, BreadcrumbList, Service) per-page as the site grows.
 */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.svg`,
    sameAs: Object.values(siteConfig.links),
  };
}
