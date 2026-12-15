import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

/** Reads published content only. Drafts stay in the editor until you press Publish. */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

/**
 * Fetch from Sanity, refreshed at most once a minute, so a published edit shows on the site
 * within about a minute. Returns null if Sanity can't be reached, so callers can fall back.
 */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  try {
    return await sanityClient.fetch<T>(query, params, { next: { revalidate: 60 } });
  } catch (error) {
    console.error("Sanity fetch failed", error);
    return null;
  }
}
