import type { Metadata } from "next";
import type { PortableTextBlock } from "next-sanity";
import { privacyHtml, privacyUpdated } from "@/content/privacy";
import { industries } from "@/content/home";
import { sanityFetch } from "@/sanity/client";
import { siteName } from "@/lib/site";

type Seo = { title?: string; description?: string };
const text = (value: string | undefined, fallback: string) => (value?.trim() ? value.trim() : fallback);

/** Title and description from the "Google and link previews" fields, over the ones in the code. */
export function withSeo(seo: Seo | undefined, fallback: { title: string; description: string }) {
  return { title: text(seo?.title, fallback.title), description: text(seo?.description, fallback.description) };
}

/** Adds "| My Lead Partner" only when the whole title still fits in what Google shows (about 60 characters). */
export function fitTitle(title: string) {
  const branded = `${title} | ${siteName}`;
  return branded.length <= 60 ? branded : title;
}

/** Shortens text to fit a search description, ending on a full word. */
export function clip(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  // Prefer ending at a sentence if one finishes late enough
  const cut = clean.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}...`;
}

/** Metadata for a page, including its link preview, from a title and description. */
export function pageMetadata(url: string, { title, description }: { title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, type: "website", locale: "en_CA" },
    twitter: { card: "summary_large_image", title, description },
  };
}

// ---------- About ----------

export type AboutContent = {
  headline: string;
  intro: string;
  industries: string[];
  storyHeading: string;
  story: string[];
  workHeading: string;
  principles: { title: string; body: string }[];
  ctaTitle: string;
  ctaBody: string;
  seo: { title: string; description: string };
};

export const defaultAbout: AboutContent = {
  headline: "We only work with people who *build* spaces.",
  intro:
    "My Lead Partner is a growth partner for businesses that design, build and furnish homes. We run the marketing so you can stay on site, and we're measured on the consultations it books.",
  industries,
  storyHeading: "Why we *chose* one industry",
  story: [
    "An interior design client taught us more than any course could. Their ads brought in hundreds of leads, and almost none of them booked. The ads weren't the problem. Everything around them was: a form anyone could tap through, no follow-up, and nothing that helped a homeowner decide.",
    "Fixing it meant treating ads, Google, social and the website as one system, and judging all of it on visits booked. That works especially well in this industry, because homeowners buy the same way everywhere. They look at your past work, check your reviews, and only then reach out.",
    "So we focused. We'd rather know one industry deeply than many on the surface.",
  ],
  workHeading: "How we *work*",
  principles: [
    { title: "One team, every channel", body: "Ads, Google profile, social and website sit with the same people, so nothing falls between vendors." },
    { title: "Judged on booked consultations", body: "Not clicks, reach or follower counts. If it doesn't lead to a booked call, we change it." },
    { title: "Month to month", body: "No long contracts. We keep your business by being worth it every month." },
    { title: "Everything stays yours", body: "Your ad account, Google profile, social handles and website are in your name from day one." },
  ],
  ctaTitle: "Let's see if we're a *fit*",
  ctaBody: "Book a 30-minute call. We'll look at where your enquiries come from today and tell you honestly whether we can help.",
  seo: {
    title: "About | My Lead Partner",
    description:
      "My Lead Partner is a growth partner for interior designers, renovation contractors, kitchen and furniture makers and architects.",
  },
};

type SanityAbout = {
  headline?: string;
  intro?: string;
  storyHeading?: string;
  story?: string;
  workHeading?: string;
  principles?: { title?: string; body?: string }[];
  ctaTitle?: string;
  ctaBody?: string;
  seo?: Seo;
};

export async function getAbout(): Promise<AboutContent> {
  const doc = await sanityFetch<SanityAbout | null>(`*[_id == "aboutPage"][0]`);
  if (!doc) return defaultAbout;
  const d = defaultAbout;
  const story = (doc.story ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const principles = (doc.principles ?? []).filter((p) => p.title && p.body) as { title: string; body: string }[];
  return {
    headline: text(doc.headline, d.headline),
    intro: text(doc.intro, d.intro),
    industries: d.industries,
    storyHeading: text(doc.storyHeading, d.storyHeading),
    story: story.length ? story : d.story,
    workHeading: text(doc.workHeading, d.workHeading),
    principles: principles.length ? principles : d.principles,
    ctaTitle: text(doc.ctaTitle, d.ctaTitle),
    ctaBody: text(doc.ctaBody, d.ctaBody),
    seo: withSeo(doc.seo, d.seo),
  };
}

// ---------- Privacy ----------

export type PrivacyContent = {
  updated: string;
  /** Rich text from /studio, or the HTML in the code until it is published there */
  body: PortableTextBlock[] | null;
  html: string;
  seo: { title: string; description: string };
};

export const defaultPrivacySeo = {
  title: "Privacy Policy | My Lead Partner",
  description: "How My Lead Partner collects, uses and protects information when you visit the site or book a call.",
};

export async function getPrivacy(): Promise<PrivacyContent> {
  const doc = await sanityFetch<{ updated?: string; body?: PortableTextBlock[]; seo?: Seo } | null>(`*[_id == "privacyPage"][0]`);
  const body = doc?.body?.length ? doc.body : null;
  return {
    updated: text(doc?.updated, privacyUpdated),
    body,
    html: privacyHtml,
    seo: withSeo(doc?.seo, defaultPrivacySeo),
  };
}

/** "December 2026" from "2026-12-01" */
export function monthYear(date: string) {
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}

// ---------- Homepage title and description ----------

export async function getHomeSeo(fallback: { title: string; description: string }) {
  const doc = await sanityFetch<{ seo?: Seo } | null>(`*[_id == "homePage"][0]{seo}`);
  return withSeo(doc?.seo, fallback);
}
