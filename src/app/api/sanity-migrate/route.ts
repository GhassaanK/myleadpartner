import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createClient } from "next-sanity";
import { codePosts } from "@/content/posts";
import { privacyHtml, privacyUpdated } from "@/content/privacy";
import { fallbackResults } from "@/content/results";
import { services } from "@/content/services";
import { defaultHome } from "@/lib/home";
import { defaultAbout, defaultPrivacySeo } from "@/lib/pages";
import { defaultPricing } from "@/lib/pricing";
import { htmlToBlocks } from "@/sanity/htmlToBlocks";
import { apiVersion, dataset, projectId } from "@/sanity/env";

/**
 * ONE-TIME COPY of text written in the code into Sanity. Only works on your computer
 * (npm run dev), never on the live site. Run it with: npm run migrate:sanity -- about privacy
 * Parts: home, pricing, services, about, privacy, posts.
 * "update" is different: it OVERWRITES pricing, the five services, the homepage intro and FAQs, the About
 * story and cards, case study service tags and post text with what's in the code. Use it after the
 * December 2026 plan change (Google Ads and appointment setting in Growth, no organic social). Never overwrites anything already in Sanity.
 * Delete this file and scripts/migrate-to-sanity.mjs once everything is copied.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return new Response("Not found", { status: 404 });
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) return Response.json({ error: "Add SANITY_WRITE_TOKEN to .env.local and restart npm run dev." }, { status: 500 });
  if (request.headers.get("x-migrate-token") !== token) return Response.json({ error: "Wrong token." }, { status: 401 });

  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  const log: string[] = [];
  const uploaded = new Map<string, string>();

  async function image(src: string, alt: string) {
    if (!src) return undefined;
    try {
      let assetId = uploaded.get(src);
      if (!assetId) {
        const buffer = src.startsWith("/")
          ? await readFile(join(process.cwd(), "public", src))
          : Buffer.from(await (await fetch(src)).arrayBuffer());
        const asset = await client.assets.upload("image", buffer, { filename: src.split("/").pop()?.split("?")[0] || "image" });
        assetId = asset._id;
        uploaded.set(src, assetId);
      }
      return { _type: "image", _key: crypto.randomUUID().slice(0, 12), asset: { _type: "reference", _ref: assetId }, alt };
    } catch (error) {
      log.push(`Could not upload ${src}: ${String(error)}`);
      return undefined;
    }
  }

  const only = new URL(request.url).searchParams.getAll("only");
  const exists = async (id: string) => {
    if (!(await client.getDocument(id))) return false;
    log.push(`${id} already in Sanity, left as it is`);
    return true;
  };

  if (only.includes("home") && !(await exists("homePage"))) {
    const h = defaultHome;
    const featuredImage = h.featured.image ? await image(h.featured.image, h.featured.imageAlt) : undefined;
    const heroImage = h.hero.image ? await image(h.hero.image, h.hero.imageAlt) : undefined;
    const asImage = (img: NonNullable<Awaited<ReturnType<typeof image>>>) => ({ _type: "image", asset: img.asset, alt: img.alt });
    await client.createIfNotExists({
      _id: "homePage",
      _type: "homePage",
      heroHeadline: h.hero.headline,
      heroIntro: h.hero.intro,
      heroNote: h.hero.note,
      ...(heroImage ? { heroImage: asImage(heroImage) } : {}),
      heroStatLabel: h.hero.stat?.label,
      heroStatValue: h.hero.stat?.value,
      heroStatChange: h.hero.stat?.change,
      heroBookingTitle: h.hero.booking?.title,
      heroBookingDetail: h.hero.booking?.detail,
      featuredHeadline: h.featured.headline,
      featuredText: h.featured.paragraphs.join("\n\n"),
      featuredStats: h.featured.stats.map((st, i) => ({ _key: `s${i}`, _type: "stat", value: st.value, label: st.label })),
      ...(featuredImage ? { featuredImage: asImage(featuredImage) } : {}),
      quoteText: h.featured.quote.text,
      quoteName: h.featured.quote.name,
      quoteRole: h.featured.quote.role,
      featuredCase: { _type: "reference", _ref: "caseStudy-steed-art", _weak: true },
      faqs: h.faqs.map((f, i) => ({ _key: `f${i}`, _type: "faq", question: f.q, answer: f.a })),
    });
    log.push("Homepage copied");
  }

  if (only.includes("pricing") && !(await exists("pricing"))) {
    const p = defaultPricing;
    await client.createIfNotExists({
      _id: "pricing",
      _type: "pricing",
      heading: p.heading,
      intro: p.intro,
      plans: p.plans.map((plan, i) => ({ _key: `p${i}`, _type: "plan", ...plan })),
      addOns: p.addOns.map((a, i) => ({ _key: `a${i}`, _type: "addOn", ...a })),
      columns: p.comparison.columns,
      rows: p.comparison.rows.map((r, i) => ({ _key: `r${i}`, _type: "row", label: r.label, cells: r.cells })),
    });
    log.push("Pricing copied");
  }

  if (only.includes("services")) {
    for (const [i, sv] of services.entries()) {
      if (await exists(`service-${sv.slug}`)) continue;
      const [before, word, after] = sv.title;
      await client.createIfNotExists({
        _id: `service-${sv.slug}`,
        _type: "service",
        name: sv.name,
        slug: sv.slug,
        order: i + 1,
        headline: `${before}*${word}*${after}`,
        lead: sv.lead,
        plan: sv.plan,
        price: sv.price,
        deliverables: sv.deliverables.map((d, j) => ({ _key: `d${j}`, _type: "deliverable", ...d })),
        steps: sv.steps.map((st, j) => ({ _key: `s${j}`, _type: "step", ...st })),
        faqs: sv.faqs.map((f, j) => ({ _key: `f${j}`, _type: "faq", question: f.q, answer: f.a })),
      });
      log.push(`Service copied: ${sv.name}`);
    }
  }

  if (only.includes("about") && !(await exists("aboutPage"))) {
    const a = defaultAbout;
    await client.createIfNotExists({
      _id: "aboutPage",
      _type: "aboutPage",
      headline: a.headline,
      intro: a.intro,
      storyHeading: a.storyHeading,
      story: a.story.join("\n\n"),
      workHeading: a.workHeading,
      principles: a.principles.map((p, i) => ({ _key: `p${i}`, _type: "principle", ...p })),
      ctaTitle: a.ctaTitle,
      ctaBody: a.ctaBody,
      seo: { _type: "seo", ...a.seo },
    });
    log.push("About copied");
  }

  if (only.includes("privacy") && !(await exists("privacyPage"))) {
    await client.createIfNotExists({
      _id: "privacyPage",
      _type: "privacyPage",
      updated: privacyUpdated,
      body: htmlToBlocks(privacyHtml),
      seo: { _type: "seo", ...defaultPrivacySeo },
    });
    log.push("Privacy policy copied");
  }

  if (only.includes("posts")) {
    for (const p of codePosts) {
      if (await exists(`post-${p.slug}`)) continue;
      await client.createIfNotExists({
        _id: `post-${p.slug}`,
        _type: "post",
        title: p.title,
        slug: { _type: "slug", current: p.slug },
        excerpt: p.excerpt,
        category: p.category,
        tags: p.tags,
        author: "My Lead Partner",
        readTime: p.readTime,
        publishedAt: p.publishedAt,
        body: htmlToBlocks(p.html),
      });
      log.push(`Post copied: ${p.title}`);
    }
  }

  if (only.includes("update")) {
    const p = defaultPricing;
    await client.createOrReplace({
      _id: "pricing",
      _type: "pricing",
      heading: p.heading,
      intro: p.intro,
      plans: p.plans.map((plan, i) => ({ _key: `p${i}`, _type: "plan", ...plan })),
      addOns: p.addOns.map((a, i) => ({ _key: `a${i}`, _type: "addOn", ...a })),
      columns: p.comparison.columns,
      rows: p.comparison.rows.map((r, i) => ({ _key: `r${i}`, _type: "row", label: r.label, cells: r.cells })),
    });
    log.push("Pricing updated");

    for (const [i, sv] of services.entries()) {
      const [before, word, after] = sv.title;
      await client.createOrReplace({
        _id: `service-${sv.slug}`,
        _type: "service",
        name: sv.name,
        slug: sv.slug,
        order: i + 1,
        headline: `${before}*${word}*${after}`,
        lead: sv.lead,
        plan: sv.plan,
        price: sv.price,
        deliverables: sv.deliverables.map((d, j) => ({ _key: `d${j}`, _type: "deliverable", ...d })),
        steps: sv.steps.map((st, j) => ({ _key: `s${j}`, _type: "step", ...st })),
        faqs: sv.faqs.map((f, j) => ({ _key: `f${j}`, _type: "faq", question: f.q, answer: f.a })),
      });
    }
    await client.delete("service-organic-social").catch(() => null);
    await client.delete("drafts.service-organic-social").catch(() => null);
    log.push("Services updated, organic social removed");

    if (await client.getDocument("homePage")) {
      await client
        .patch("homePage")
        .set({
          heroIntro: defaultHome.hero.intro,
          featuredText: defaultHome.featured.paragraphs.join("\n\n"),
          quoteText: defaultHome.featured.quote.text,
          faqs: defaultHome.faqs.map((f, i) => ({ _key: `f${i}`, _type: "faq", question: f.q, answer: f.a })),
        })
        .commit();
      log.push("Homepage intro, Steed Art text, quote and questions updated");
    }

    if (await client.getDocument("aboutPage")) {
      await client
        .patch("aboutPage")
        .set({
          story: defaultAbout.story.join("\n\n"),
          principles: defaultAbout.principles.map((pr, i) => ({ _key: `p${i}`, _type: "principle", ...pr })),
        })
        .commit();
      log.push("About updated");
    }

    for (const c of fallbackResults) {
      if (await client.getDocument(`caseStudy-${c.slug}`)) {
        await client.patch(`caseStudy-${c.slug}`).set({ services: c.services }).commit();
        log.push(`Case study tags updated: ${c.client}`);
      }
    }

    for (const post of codePosts) {
      if (await client.getDocument(`post-${post.slug}`)) {
        await client.patch(`post-${post.slug}`).set({ title: post.title, body: htmlToBlocks(post.html) }).commit();
        log.push(`Post updated: ${post.title}`);
      }
    }
  }

  if (!only.length) return Response.json({ error: "Name what to copy: home, pricing, services, about, privacy, posts or update." }, { status: 400 });
  return Response.json({ ok: true, imported: log });
}
