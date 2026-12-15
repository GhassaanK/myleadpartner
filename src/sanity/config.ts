"use client";

import { BookIcon } from "@sanity/icons/Book";
import { CaseIcon } from "@sanity/icons/Case";
import { CreditCardIcon } from "@sanity/icons/CreditCard";
import { HomeIcon } from "@sanity/icons/Home";
import { LockIcon } from "@sanity/icons/Lock";
import { PackageIcon } from "@sanity/icons/Package";
import { UsersIcon } from "@sanity/icons/Users";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./env";
import { schemaTypes } from "./schemaTypes";
import { StudioLogo, studioTheme } from "./studio";

/** The content editor, at myleadpartner.com/studio. */
export default defineConfig({
  name: "default",
  title: "My Lead Partner",
  icon: StudioLogo,
  theme: studioTheme,
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      title: "Content",
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // One fixed homepage document, opened directly instead of from a list
            S.listItem()
              .title("Homepage")
              .icon(HomeIcon)
              .child(S.document().schemaType("homePage").documentId("homePage").title("Homepage")),
            S.listItem()
              .title("Pricing")
              .icon(CreditCardIcon)
              .child(S.document().schemaType("pricing").documentId("pricing").title("Pricing")),
            S.listItem()
              .title("Services")
              .icon(PackageIcon)
              .child(
                S.documentTypeList("service")
                  .title("Services")
                  .defaultOrdering([{ field: "order", direction: "asc" }])
                  .initialValueTemplates([]),
              ),
            S.listItem()
              .title("About")
              .icon(UsersIcon)
              .child(S.document().schemaType("aboutPage").documentId("aboutPage").title("About")),
            S.listItem()
              .title("Privacy policy")
              .icon(LockIcon)
              .child(S.document().schemaType("privacyPage").documentId("privacyPage").title("Privacy policy")),
            S.divider(),
            S.listItem()
              .title("Case studies")
              .icon(CaseIcon)
              .child(
                S.documentTypeList("caseStudy")
                  .title("Case studies")
                  .defaultOrdering([
                    { field: "order", direction: "asc" },
                    { field: "publishedAt", direction: "desc" },
                  ]),
              ),
            S.listItem()
              .title("Blog posts")
              .icon(BookIcon)
              .child(S.documentTypeList("post").title("Blog posts").defaultOrdering([{ field: "publishedAt", direction: "desc" }])),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    // Only allow creating the content types listed above.
    newDocumentOptions: (prev) => prev.filter((t) => ["caseStudy", "post"].includes(t.templateId)),
    // Fixed pages (homepage, pricing, services, about, privacy) can be edited and published, never deleted or copied.
    actions: (prev, { schemaType }) =>
      ["homePage", "pricing", "service", "aboutPage", "privacyPage"].includes(schemaType) ? prev.filter((a) => !["delete", "duplicate", "unpublish"].includes(a.action ?? "")) : prev,
  },
  apiVersion,
});
