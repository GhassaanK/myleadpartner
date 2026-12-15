import { UsersIcon } from "@sanity/icons/Users";
import { defineArrayMember, defineField, defineType } from "sanity";

const serifHint = "Put *stars* around the word shown in italic.";

/** The About page. There is only one. Empty fields show the text in the code. */
export const aboutPage = defineType({
  name: "aboutPage",
  title: "About",
  type: "document",
  icon: UsersIcon,
  fieldsets: [
    { name: "top", title: "Top of the page", options: { collapsible: true, collapsed: false } },
    { name: "story", title: "Why one industry", options: { collapsible: true, collapsed: false } },
    { name: "work", title: "How we work", options: { collapsible: true, collapsed: false } },
    { name: "cta", title: "Booking section at the bottom", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string", fieldset: "top", description: serifHint }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3, fieldset: "top" }),
    defineField({ name: "storyHeading", title: "Heading", type: "string", fieldset: "story", description: serifHint }),
    defineField({
      name: "story",
      title: "Story",
      type: "text",
      rows: 10,
      fieldset: "story",
      description: "Leave an empty line between paragraphs. The last paragraph is shown darker, as the takeaway.",
    }),
    defineField({ name: "workHeading", title: "Heading", type: "string", fieldset: "work", description: serifHint }),
    defineField({
      name: "principles",
      title: "Cards",
      type: "array",
      fieldset: "work",
      description: "4 fit one row.",
      of: [
        defineArrayMember({
          type: "object",
          name: "principle",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "body", title: "Text", type: "text", rows: 2, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        }),
      ],
    }),
    defineField({ name: "ctaTitle", title: "Heading", type: "string", fieldset: "cta", description: serifHint }),
    defineField({ name: "ctaBody", title: "Text", type: "text", rows: 2, fieldset: "cta" }),
    defineField({ name: "seo", title: "Google and link previews", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "About" }) },
});
