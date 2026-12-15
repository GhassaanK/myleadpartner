import type { SanityImageSource } from "@sanity/image-url";
import { faqs, images, steedArtQuote, steedArtStats } from "@/content/home";
import { sanityFetch } from "@/sanity/client";
import { imageUrl } from "@/sanity/image";

/** Everything on the homepage that can be edited in /studio. */
export type HomeContent = {
  hero: {
    headline: string;
    intro: string;
    note: string;
    image: string | null;
    imageAlt: string;
    stat: { label: string; value: string; change: string } | null;
    booking: { title: string; detail: string } | null;
  };
  featured: {
    headline: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
    image: string | null;
    imageAlt: string;
    quote: { text: string; name: string; role: string };
    href: string;
  };
  faqs: { q: string; a: string }[];
};

/** What the page shows when Sanity is empty or can't be reached. */
export const defaultHome: HomeContent = {
  hero: {
    headline: "More *booked* consultations for interior design and renovation firms.",
    intro:
      "We run your Meta and Google ads, Google Business Profile and website as one system, and on Growth we book the site visits for you. It's built to bring you homeowners who are ready to talk, not people collecting free quotes.",
    note: "Plans from CAD $1,499/month. Month to month, cancel anytime.",
    image: images.hero,
    imageAlt: "Finished interior project",
    stat: { label: "Consultations booked this month", value: "24", change: "+38%" },
    booking: { title: "New consultation booked", detail: "Kitchen renovation, Thursday 10 am" },
  },
  featured: {
    headline: "From referrals only to 5 *signed* projects in four months",
    paragraphs: [
      "Steed Art had never marketed itself. Every project came through word of mouth. We set up their ad accounts, socials, Google Business Profile, website and a tracked lead pipeline, then started testing offers.",
      "A low-cost kitchen renovation offer brought in leads fast, but only 1 in 22 booked a site visit. An office renovation offer brought in fewer leads, and nearly half of them booked.",
    ],
    stats: steedArtStats,
    image: images.steedArt,
    imageAlt: "Visa office lounge designed and built by Steed Art",
    quote: steedArtQuote,
    href: "/results/steed-art",
  },
  faqs,
};

type SanityHome = {
  heroHeadline?: string;
  heroIntro?: string;
  heroNote?: string;
  heroImage?: SanityImageSource & { alt?: string; asset?: unknown };
  heroStatLabel?: string;
  heroStatValue?: string;
  heroStatChange?: string;
  heroBookingTitle?: string;
  heroBookingDetail?: string;
  featuredHeadline?: string;
  featuredText?: string;
  featuredStats?: { value?: string; label?: string }[];
  featuredImage?: SanityImageSource & { alt?: string; asset?: unknown };
  quoteText?: string;
  quoteName?: string;
  quoteRole?: string;
  featuredSlug?: string;
  faqs?: { question?: string; answer?: string }[];
};

const query = `*[_id == "homePage"][0]{..., "featuredSlug": featuredCase->slug.current}`;

const text = (value: string | undefined, fallback: string) => (value?.trim() ? value.trim() : fallback);

/**
 * Homepage content from Sanity, field by field: anything empty in the editor keeps the text
 * written in the code. Refreshes at most once a minute after you publish.
 */
export async function getHomeContent(): Promise<HomeContent> {
  const doc = await sanityFetch<SanityHome | null>(query);
  if (!doc) return defaultHome;
  const d = defaultHome;

  // A document that exists means the cards are managed in the editor, so an empty field hides them.
  const statValue = doc.heroStatValue?.trim();
  const bookingTitle = doc.heroBookingTitle?.trim();
  const stats = (doc.featuredStats ?? []).filter((s) => s.value && s.label) as { value: string; label: string }[];
  const faqs = (doc.faqs ?? []).filter((f) => f.question && f.answer).map((f) => ({ q: f.question!, a: f.answer! }));
  const paragraphs = (doc.featuredText ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    hero: {
      headline: text(doc.heroHeadline, d.hero.headline),
      intro: text(doc.heroIntro, d.hero.intro),
      note: text(doc.heroNote, d.hero.note),
      image: doc.heroImage?.asset ? imageUrl(doc.heroImage, 2400) : d.hero.image,
      imageAlt: text(doc.heroImage?.alt, d.hero.imageAlt),
      stat: statValue
        ? { label: text(doc.heroStatLabel, ""), value: statValue, change: doc.heroStatChange?.trim() ?? "" }
        : null,
      booking: bookingTitle ? { title: bookingTitle, detail: doc.heroBookingDetail?.trim() ?? "" } : null,
    },
    featured: {
      headline: text(doc.featuredHeadline, d.featured.headline),
      paragraphs: paragraphs.length ? paragraphs : d.featured.paragraphs,
      stats: stats.length ? stats : d.featured.stats,
      image: doc.featuredImage?.asset ? imageUrl(doc.featuredImage, 1200) : d.featured.image,
      imageAlt: text(doc.featuredImage?.alt, d.featured.imageAlt),
      quote: {
        text: text(doc.quoteText, d.featured.quote.text),
        name: text(doc.quoteName, d.featured.quote.name),
        role: text(doc.quoteRole, d.featured.quote.role),
      },
      href: doc.featuredSlug ? `/results/${doc.featuredSlug}` : d.featured.href,
    },
    faqs: faqs.length ? faqs : d.faqs,
  };
}
