import type { PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/client";
import { imageUrl } from "@/sanity/image";

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  headlineMetric: string;
  metricLabel: string;
  highlightMetrics: HighlightMetric[];
  duration: string;
  services: string[];
  tags: string[];
  publishedAt: string;
  coverImagePath: string;
  galleryImages: string[];
  /** HTML, for case studies from the code or the old Firebase admin */
  content: string;
  /** Rich text, for case studies written in Sanity */
  body?: PortableTextBlock[];
};

export type HighlightMetric = {
  value: string;
  label: string;
};

function toIsoDate(value: unknown) {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return new Date(value).toISOString();
  if (
    typeof value === "object" &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    return value.toDate().toISOString();
  }
  return new Date().toISOString();
}

export function caseStudyDescription(caseStudy: CaseStudy, maxLength = 180) {
  const text =
    caseStudy.summary ||
    caseStudy.content
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  if (!text) return "A My Lead Partner case study on building growth as a system.";
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trim()}...` : text;
}

// ---------- Sanity (the CMS at /studio) ----------

type SanityImage = { asset?: { _ref?: string }; alt?: string };
type SanityCaseStudy = {
  _id: string;
  title?: string;
  slug?: string;
  client?: string;
  category?: string;
  summary?: string;
  metrics?: HighlightMetric[];
  duration?: string;
  services?: string[];
  tags?: string[];
  publishedAt?: string;
  coverImage?: SanityImage;
  gallery?: SanityImage[];
  body?: PortableTextBlock[];
};

const caseStudyQuery = `*[_type == "caseStudy" && defined(slug.current)]
  | order(coalesce(order, 999) asc, publishedAt desc) {
    _id, title, "slug": slug.current, client, category, summary, metrics[]{value, label},
    duration, services, tags, publishedAt, coverImage, gallery, body
  }`;

function fromSanity(doc: SanityCaseStudy): CaseStudy {
  const metrics = (doc.metrics ?? []).filter((m) => m?.value);
  return {
    id: doc._id,
    slug: doc.slug ?? doc._id,
    title: doc.title ?? "Untitled case study",
    client: doc.client ?? "Client",
    category: doc.category ?? "",
    summary: doc.summary ?? "",
    headlineMetric: metrics[0]?.value ?? "",
    metricLabel: metrics[0]?.label ?? "",
    highlightMetrics: metrics,
    duration: doc.duration ?? "",
    services: doc.services ?? [],
    tags: doc.tags ?? [],
    publishedAt: toIsoDate(doc.publishedAt),
    coverImagePath: imageUrl(doc.coverImage),
    galleryImages: (doc.gallery ?? []).map((img) => imageUrl(img, 1600)).filter(Boolean),
    content: "",
    body: doc.body ?? [],
  };
}

/** Case studies published in Sanity, or null when there are none yet (or Sanity can't be reached). */
async function getSanityCaseStudies(): Promise<CaseStudy[] | null> {
  const docs = await sanityFetch<SanityCaseStudy[]>(caseStudyQuery);
  return docs && docs.length ? docs.map(fromSanity) : null;
}

/**
 * Every case study the site shows, in the order set in /studio.
 * If Sanity can't be reached, the ones written in content/results.ts keep the page up.
 */
export async function getResults(): Promise<CaseStudy[]> {
  const fromSanity = await getSanityCaseStudies();
  if (fromSanity) return fromSanity;
  const { fallbackResults } = await import("@/content/results");
  return fallbackResults;
}

export async function getResult(slug: string): Promise<CaseStudy | null> {
  return (await getResults()).find((c) => c.slug === slug) ?? null;
}
