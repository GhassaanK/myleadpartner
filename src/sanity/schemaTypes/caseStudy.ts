import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * A case study. The form reads top to bottom in the order the page does: who, headline, summary,
 * stats, cover, story, gallery. Page settings that rarely change sit in a folded "Details" section.
 */
export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  icon: CaseIcon,
  fieldsets: [{ name: "details", title: "Details", description: "Web address, industry, tags and order on the Results page", options: { collapsible: true, collapsed: true } }],
  fields: [
    defineField({ name: "client", title: "Client", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
      description: "Lead with the result, e.g. From referrals only to 5 signed projects in four months. Up to 90 characters.",
      validation: (r) => r.required().max(90),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "Two sentences under the headline. Also the description Google and link previews show. Keep it under 160 characters for Google.",
      validation: (r) => [r.max(260), r.max(160).warning("Google cuts descriptions after about 160 characters.")],
    }),
    defineField({
      name: "metrics",
      title: "Stats",
      type: "array",
      description: "Up to 4. The first two also appear on the Results card, so put the strongest first. Real numbers only.",
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "metric",
          fields: [
            defineField({ name: "value", title: "Number", type: "string", description: "e.g. 40x, 55, 45%", validation: (r) => r.required().max(8) }),
            defineField({ name: "label", title: "What it measures", type: "string", description: "e.g. gross profit on ad spend", validation: (r) => r.required().max(48) }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      description: "Landscape, at least 1600px wide. After uploading, click the crop icon to set the focus point.",
      fields: [{ name: "alt", type: "string", title: "Describe the image", description: "For screen readers and Google, e.g. Visa office lounge by Steed Art" }],
    }),
    defineField({ name: "body", title: "Story", type: "blockContent", description: "Suggested sections: The starting point, What we did, The result. End with the client's quote as a Quote block." }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      description: "Extra photos at the end of the page. An even number looks best.",
      options: { layout: "grid" },
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Describe the image" }] })],
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      fieldset: "details",
      description: "The end of the page link: myleadpartner.com/results/… Press Generate. Don't change it once the page is live.",
      options: { source: "client", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "category", title: "Industry", type: "string", fieldset: "details", description: "e.g. Interior design and renovation" }),
    defineField({ name: "tags", title: "Tags on the card", type: "array", fieldset: "details", of: [{ type: "string" }], options: { layout: "tags" }, validation: (r) => r.max(3) }),
    defineField({ name: "services", title: "Services we provided", type: "array", fieldset: "details", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "duration", title: "Timeline", type: "string", fieldset: "details", description: "e.g. Ongoing since August 2026" }),
    defineField({ name: "order", title: "Position on the Results page", type: "number", fieldset: "details", description: "1 shows first. Leave empty to sort by date." }),
    defineField({ name: "publishedAt", title: "Date", type: "datetime", fieldset: "details", initialValue: () => new Date().toISOString() }),
  ],
  orderings: [
    { title: "Results page order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { client: "client", title: "title", media: "coverImage", m0: "metrics.0", m1: "metrics.1", order: "order" },
    prepare({ client, title, media, m0, m1, order }) {
      const stats = [m0, m1].filter((m) => m?.value).map((m) => `${m.value} ${m.label}`).join(", ");
      return {
        title: `${order ? `${order}. ` : ""}${client || "New case study"}`,
        subtitle: stats || title,
        media: media ?? CaseIcon,
      };
    },
  },
});
