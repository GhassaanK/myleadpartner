import { services as codeServices, type Service } from "@/content/services";
import { sanityFetch } from "@/sanity/client";

/** A service as shown on its page: the code's version with any text edited in /studio on top. */
export type ServiceContent = Service & { headline: string };

type Item = { title?: string; body?: string };
type SanityService = {
  slug?: string;
  headline?: string;
  lead?: string;
  plan?: string;
  price?: string;
  deliverables?: Item[];
  steps?: Item[];
  faqs?: { question?: string; answer?: string }[];
};

const text = (value: string | undefined, fallback: string) => (value?.trim() ? value.trim() : fallback);
const items = (list: Item[] | undefined, fallback: { title: string; body: string }[]) => {
  const clean = (list ?? []).filter((i) => i.title && i.body) as { title: string; body: string }[];
  return clean.length ? clean : fallback;
};

function merge(s: Service, doc: SanityService | undefined): ServiceContent {
  const [before, word, after] = s.title;
  const headline = `${before}*${word}*${after}`;
  if (!doc) return { ...s, headline };
  const faqs = (doc.faqs ?? []).filter((f) => f.question && f.answer).map((f) => ({ q: f.question!, a: f.answer! }));
  return {
    ...s,
    headline: text(doc.headline, headline),
    lead: text(doc.lead, s.lead),
    plan: text(doc.plan, s.plan),
    price: text(doc.price, s.price),
    deliverables: items(doc.deliverables, s.deliverables),
    steps: items(doc.steps, s.steps),
    faqs: faqs.length ? faqs : s.faqs,
  };
}

/** All four services, in menu order. Edits published in /studio show within a minute. */
export async function getServices(): Promise<ServiceContent[]> {
  const docs = await sanityFetch<SanityService[]>(`*[_type == "service"]{slug, headline, lead, plan, price, deliverables, steps, faqs}`);
  const bySlug = new Map((docs ?? []).map((d) => [d.slug, d]));
  return codeServices.map((s) => merge(s, bySlug.get(s.slug)));
}

export async function getServiceContent(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}
