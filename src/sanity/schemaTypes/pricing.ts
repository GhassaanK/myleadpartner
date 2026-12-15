import { CreditCardIcon } from "@sanity/icons/CreditCard";
import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * The pricing section on the homepage and the comparison table under it. There is only one.
 * Empty fields show the text in the code.
 */
export const pricing = defineType({
  name: "pricing",
  title: "Pricing",
  type: "document",
  icon: CreditCardIcon,
  fieldsets: [
    { name: "plans", title: "Plans and add-ons", options: { collapsible: true, collapsed: false } },
    { name: "table", title: "Comparison table", description: "The table under the plans", options: { collapsible: true, collapsed: false } },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      fieldset: "plans",
      description: "Put *stars* around the word shown in italic, e.g. Two plans. Month to month. *No* setup fees.",
    }),
    defineField({ name: "intro", title: "Line under the heading", type: "text", rows: 2, fieldset: "plans" }),
    defineField({
      name: "plans",
      title: "Plans",
      type: "array",
      fieldset: "plans",
      description: "Two sit side by side.",
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "plan",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "price", title: "Price", type: "string", description: "e.g. $1,499. CAD/month is added after it.", validation: (r) => r.required() }),
            defineField({ name: "blurb", title: "Who it's for", type: "string" }),
            defineField({ name: "featured", title: "Mark as most popular", type: "boolean", initialValue: false }),
            defineField({ name: "features", title: "What's included", type: "array", of: [{ type: "string" }] }),
          ],
          preview: {
            select: { name: "name", price: "price", featured: "featured" },
            prepare: ({ name, price, featured }) => ({ title: `${name}  ${price}`, subtitle: featured ? "Most popular" : "" }),
          },
        }),
      ],
    }),
    defineField({
      name: "addOns",
      title: "Add-ons",
      type: "array",
      fieldset: "plans",
      of: [
        defineArrayMember({
          type: "object",
          name: "addOn",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "note", title: "Small line", type: "string", description: "e.g. Add-on, one time" }),
            defineField({ name: "price", title: "Price", type: "string", description: "e.g. $699 CAD", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        }),
      ],
    }),
    defineField({
      name: "columns",
      title: "Columns",
      type: "array",
      fieldset: "table",
      description: "The first column is you and is highlighted.",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      fieldset: "table",
      of: [
        defineArrayMember({
          type: "object",
          name: "row",
          fields: [
            defineField({ name: "label", title: "Compared on", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "cells",
              title: "One answer per column, in the same order",
              type: "array",
              of: [{ type: "string" }],
              validation: (r) =>
                r.custom((cells, context) => {
                  const columns = (context.document?.columns as string[] | undefined)?.length ?? 0;
                  const count = (cells as string[] | undefined)?.length ?? 0;
                  return columns && count !== columns ? `Needs ${columns} answers, one per column. Has ${count}.` : true;
                }),
            }),
          ],
          preview: { select: { title: "label" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Pricing" }) },
});
