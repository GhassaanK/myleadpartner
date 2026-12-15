import { defineField, defineType } from "sanity";

/** Title and description for Google and link previews, on pages that have them. */
export const seo = defineType({
  name: "seo",
  title: "Google and link previews",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      description: "The blue link in Google and the tab name. Leave empty to keep the current one.",
      validation: (r) => r.max(60).warning("Google cuts titles after about 60 characters."),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "The grey text under the link in Google, and in link previews.",
      validation: (r) => r.max(160).warning("Google cuts descriptions after about 160 characters."),
    }),
  ],
});
