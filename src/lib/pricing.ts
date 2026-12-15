import { addOns, comparison, plans } from "@/content/home";
import { sanityFetch } from "@/sanity/client";

export type PricingContent = {
  heading: string;
  intro: string;
  plans: { name: string; price: string; blurb: string; featured: boolean; features: string[] }[];
  addOns: { name: string; note: string; price: string }[];
  comparison: { columns: string[]; rows: { label: string; cells: string[] }[] };
};

/** What the page shows when Sanity is empty or can't be reached. */
export const defaultPricing: PricingContent = {
  heading: "Two plans. Month to month. *No* setup fees.",
  intro: "Ad spend is paid directly to Meta and Google and isn't included. We recommend starting at CAD $1,000/month or more.",
  plans,
  addOns,
  comparison,
};

type SanityPricing = {
  heading?: string;
  intro?: string;
  plans?: { name?: string; price?: string; blurb?: string; featured?: boolean; features?: string[] }[];
  addOns?: { name?: string; note?: string; price?: string }[];
  columns?: string[];
  rows?: { label?: string; cells?: string[] }[];
};

const text = (value: string | undefined, fallback: string) => (value?.trim() ? value.trim() : fallback);

/** Pricing from /studio, field by field: anything empty keeps the text in the code. */
export async function getPricing(): Promise<PricingContent> {
  const doc = await sanityFetch<SanityPricing | null>(`*[_id == "pricing"][0]`);
  if (!doc) return defaultPricing;
  const d = defaultPricing;
  const docPlans = (doc.plans ?? [])
    .filter((p) => p.name && p.price)
    .map((p) => ({ name: p.name!, price: p.price!, blurb: p.blurb ?? "", featured: !!p.featured, features: (p.features ?? []).filter(Boolean) }));
  const docAddOns = (doc.addOns ?? []).filter((a) => a.name && a.price).map((a) => ({ name: a.name!, note: a.note ?? "", price: a.price! }));
  const columns = (doc.columns ?? []).filter(Boolean);
  const rows = (doc.rows ?? []).filter((r) => r.label).map((r) => ({ label: r.label!, cells: r.cells ?? [] }));
  return {
    heading: text(doc.heading, d.heading),
    intro: text(doc.intro, d.intro),
    plans: docPlans.length ? docPlans : d.plans,
    addOns: docAddOns.length ? docAddOns : d.addOns,
    comparison: columns.length && rows.length ? { columns, rows } : d.comparison,
  };
}
