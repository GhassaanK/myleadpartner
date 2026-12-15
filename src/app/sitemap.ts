import type { MetadataRoute } from "next";
import { getResults } from "@/lib/case-studies";
import { services } from "@/content/services";
import { getPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

// When the site's pages were last meaningfully changed. Update this when you edit page content,
// so the sitemap tells search engines the truth. Case studies and posts use their own dates.
const PAGES_UPDATED = new Date("2026-12-12");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, caseStudies] = await Promise.all([getPosts(), getResults()]);
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: posts[0] ? new Date(posts[0].updatedAt) : PAGES_UPDATED,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/results`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [
    ...staticRoutes,
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((caseStudy) => ({
      url: `${siteUrl}/results/${caseStudy.slug}`,
      lastModified: new Date(caseStudy.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
