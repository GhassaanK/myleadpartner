import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";

const serifHint = "Put *stars* around the word shown in italic, e.g. More *booked* consultations.";

/**
 * The homepage text, stats and FAQs. There is only one of these. Any field left empty shows the
 * text that is written in the code, so the page never breaks.
 */
export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  icon: HomeIcon,
  fieldsets: [
    { name: "hero", title: "Top of the page", options: { collapsible: true, collapsed: false } },
    { name: "heroCards", title: "Cards on the hero image", description: "Leave the number empty to hide the stat card. Leave the title empty to hide the booking card.", options: { collapsible: true, collapsed: true } },
    { name: "featured", title: "Featured case study", description: "The dark section with the Steed Art story", options: { collapsible: true, collapsed: false } },
    { name: "faq", title: "Questions", options: { collapsible: true, collapsed: false } },
  ],
  fields: [
    // Top of the page
    defineField({ name: "heroHeadline", title: "Headline", type: "string", fieldset: "hero", description: serifHint, validation: (r) => r.max(110) }),
    defineField({ name: "heroIntro", title: "Intro", type: "text", rows: 3, fieldset: "hero", description: "The paragraph under the headline.", validation: (r) => r.max(320) }),
    defineField({ name: "heroNote", title: "Small line under the buttons", type: "string", fieldset: "hero", description: "e.g. Plans from CAD $1,499/month. Month to month, cancel anytime." }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      fieldset: "hero",
      options: { hotspot: true },
      description: "Wide landscape, at least 2400px wide. Shows a grey placeholder until you add one.",
      fields: [{ name: "alt", type: "string", title: "Describe the image", description: "For screen readers and Google" }],
    }),

    // Cards on the hero image
    defineField({ name: "heroStatLabel", title: "Stat card: label", type: "string", fieldset: "heroCards", description: "e.g. Consultations booked this month" }),
    defineField({ name: "heroStatValue", title: "Stat card: number", type: "string", fieldset: "heroCards", description: "e.g. 24. Real numbers only.", validation: (r) => r.max(8) }),
    defineField({ name: "heroStatChange", title: "Stat card: change", type: "string", fieldset: "heroCards", description: "e.g. +38%. Leave empty to hide the green badge.", validation: (r) => r.max(8) }),
    defineField({ name: "heroBookingTitle", title: "Booking card: title", type: "string", fieldset: "heroCards", description: "e.g. New consultation booked" }),
    defineField({ name: "heroBookingDetail", title: "Booking card: detail", type: "string", fieldset: "heroCards", description: "e.g. Kitchen renovation, Thursday 10 am" }),

    // Featured case study
    defineField({ name: "featuredHeadline", title: "Headline", type: "string", fieldset: "featured", description: serifHint, validation: (r) => r.max(100) }),
    defineField({ name: "featuredText", title: "Story", type: "text", rows: 6, fieldset: "featured", description: "Leave an empty line between paragraphs. Two short paragraphs read best." }),
    defineField({
      name: "featuredStats",
      title: "Stats",
      type: "array",
      fieldset: "featured",
      description: "Exactly 3 fit the row. Real numbers only.",
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "value", title: "Number", type: "string", description: "e.g. 40x", validation: (r) => r.required().max(8) }),
            defineField({ name: "label", title: "What it measures", type: "string", description: "e.g. gross profit on ad spend", validation: (r) => r.required().max(40) }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    defineField({
      name: "featuredImage",
      title: "Image",
      type: "image",
      fieldset: "featured",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Describe the image" }],
    }),
    defineField({ name: "quoteText", title: "Client quote", type: "text", rows: 4, fieldset: "featured", description: "Their words, without quote marks." }),
    defineField({ name: "quoteName", title: "Quote: name", type: "string", fieldset: "featured" }),
    defineField({ name: "quoteRole", title: "Quote: role and company", type: "string", fieldset: "featured", description: "e.g. Founder, Steed Art" }),
    defineField({
      name: "featuredCase",
      title: "Read the full case study",
      type: "reference",
      to: [{ type: "caseStudy" }],
      fieldset: "featured",
      description: "Which case study the link opens.",
    }),

    // Questions
    defineField({
      name: "faqs",
      title: "Questions and answers",
      type: "array",
      fieldset: "faq",
      description: "Drag to reorder. These also appear in Google results as FAQs.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
    defineField({ name: "seo", title: "Google and link previews", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});
