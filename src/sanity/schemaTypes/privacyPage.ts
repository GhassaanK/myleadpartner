import { LockIcon } from "@sanity/icons/Lock";
import { defineField, defineType } from "sanity";

/** The privacy policy. There is only one. */
export const privacyPage = defineType({
  name: "privacyPage",
  title: "Privacy policy",
  type: "document",
  icon: LockIcon,
  fields: [
    defineField({
      name: "updated",
      title: "Last updated",
      type: "date",
      description: "Change this whenever the policy changes in a way that matters.",
      options: { dateFormat: "MMMM YYYY" },
    }),
    defineField({ name: "body", title: "Policy", type: "blockContent" }),
    defineField({ name: "seo", title: "Google and link previews", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Privacy policy" }) },
});
