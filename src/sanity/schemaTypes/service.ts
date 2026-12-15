import { PackageIcon } from "@sanity/icons/Package";
import { defineArrayMember, defineField, defineType } from "sanity";

const item = (name: string, bodyRows = 2) =>
  defineArrayMember({
    type: "object",
    name,
    fields: [
      defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
      defineField({ name: "body", title: "Text", type: "text", rows: bodyRows, validation: (r) => r.required() }),
    ],
    preview: { select: { title: "title", subtitle: "body" } },
  });

/**
 * One service page, such as /services/paid-social. There are four, fixed in the code because they
 * also drive the menu: the text on each page is edited here. Empty fields show the text in the code.
 */
export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  icon: PackageIcon,
  fields: [
    defineField({
      name: "name",
      title: "Service",
      type: "string",
      readOnly: true,
      description: "Set in the code, because it also appears in the menu.",
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Put *stars* around the word shown in italic, e.g. Get found when homeowners search *near me*.",
      validation: (r) => r.max(90),
    }),
    defineField({
      name: "lead",
      title: "Intro",
      type: "text",
      rows: 4,
      description: "The paragraph under the headline. Also the description Google shows, so lead with what matters.",
      validation: (r) => [r.max(320), r.max(200).warning("Google shows roughly the first 160 characters.")],
    }),
    defineField({ name: "plan", title: "Which plan includes it", type: "string", description: "e.g. Included in Basic and Growth" }),
    defineField({ name: "price", title: "Price line", type: "string", description: "e.g. From CAD $1,499/month" }),
    defineField({
      name: "deliverables",
      title: "What you get",
      type: "array",
      description: "Cards in rows of three, so 3 or 6 look best.",
      of: [item("deliverable")],
    }),
    defineField({
      name: "steps",
      title: "How it works",
      type: "array",
      description: "Exactly 4 fit the row. Numbered automatically.",
      validation: (r) => r.max(4),
      of: [item("step")],
    }),
    defineField({
      name: "faqs",
      title: "Questions and answers",
      type: "array",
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
    defineField({ name: "slug", title: "Web address", type: "string", hidden: true, readOnly: true }),
    defineField({ name: "order", title: "Order", type: "number", hidden: true, readOnly: true }),
  ],
  preview: { select: { title: "name", subtitle: "plan" } },
});
