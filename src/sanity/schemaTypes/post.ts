import { BookIcon } from "@sanity/icons/Book";
import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  icon: BookIcon,
  fieldsets: [{ name: "details", title: "Details", description: "Web address, category, author, date and share image", options: { collapsible: true, collapsed: true } }],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => [r.required().max(100), r.max(60).warning("Google cuts titles after about 60 characters.")] }),
    defineField({
      name: "excerpt",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "One or two sentences. Shown on the blog page and in Google.",
      validation: (r) => [r.max(200), r.max(160).warning("Google cuts descriptions after about 160 characters.")],
    }),
    defineField({ name: "body", title: "Content", type: "blockContent" }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      fieldset: "details",
      options: { source: "title", maxLength: 80 },
      description: "The end of the post link: myleadpartner.com/blog/… Press Generate. Don't change it once the post is live.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "category", title: "Category", type: "string", fieldset: "details" }),
    defineField({ name: "tags", title: "Tags", type: "array", fieldset: "details", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "author", title: "Author", type: "string", fieldset: "details", initialValue: "My Lead Partner" }),
    defineField({ name: "readTime", title: "Read time", type: "string", fieldset: "details", description: "e.g. 5 min read" }),
    defineField({ name: "publishedAt", title: "Date", type: "datetime", fieldset: "details", initialValue: () => new Date().toISOString() }),
    defineField({
      name: "coverImage",
      title: "Share image",
      type: "image",
      fieldset: "details",
      options: { hotspot: true },
      description: "Optional, 1200 × 630. Used for link previews; a branded card is made automatically if empty.",
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", category: "category", date: "publishedAt", media: "coverImage" },
    prepare({ title, category, date, media }) {
      const when = date ? new Date(date).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" }) : "Not dated";
      return { title: title || "New post", subtitle: [category, when].filter(Boolean).join(", "), media: media ?? BookIcon };
    },
  },
});
