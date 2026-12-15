import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

const dev = process.env.NODE_ENV === "development";

/** Reads published content only. Drafts stay in the editor until you press Publish. */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // Straight from Sanity while developing, so a publish shows on the next reload
  useCdn: !dev,
  perspective: "published",
});

/**
 * Fetch from Sanity. On the live site it refreshes at most once a minute, so a published edit shows
 * within about a minute. While developing it is never cached. Returns null if Sanity can't be
 * reached, so callers can fall back.
 */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  try {
    return await sanityClient.fetch<T>(query, params, dev ? { cache: "no-store" } : { next: { revalidate: 60 } });
  } catch (error) {
    console.error("Sanity fetch failed", error);
    return null;
  }
}
