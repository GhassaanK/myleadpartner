// Sanity project details. Neither is secret: the project ID is visible in every request the site makes.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "w85d78yk";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
// The date the site's queries were written against. Sanity keeps behaviour stable per date.
export const apiVersion = "2026-12-01";
