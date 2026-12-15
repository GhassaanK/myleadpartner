import { toPlainText, type PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/client";
import { imageUrl } from "@/sanity/image";
import { defaultAuthor } from "./site";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  publishedAt: string;
  /** Last edit in Sanity, for search engines */
  updatedAt: string;
  content: string;
  ogImagePath: string;
  author: string;
  /** Short summary written in Sanity */
  excerpt?: string;
  /** Rich text, for posts written in Sanity */
  body?: PortableTextBlock[];
};

// ---------- Sanity (the CMS at /studio) ----------

type SanityPost = {
  _id: string;
  _updatedAt?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  category?: string;
  tags?: string[];
  author?: string;
  readTime?: string;
  publishedAt?: string;
  coverImage?: { asset?: { _ref?: string } };
  body?: PortableTextBlock[];
};

const postQuery = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id, _updatedAt, title, "slug": slug.current, excerpt, category, tags, author, readTime, publishedAt, coverImage, body
}`;

function fromSanity(doc: SanityPost): BlogPost {
  const slug = doc.slug ?? doc._id;
  const cover = imageUrl(doc.coverImage, 1200);
  return {
    id: doc._id,
    slug,
    title: doc.title ?? "Untitled post",
    category: doc.category ?? "Growth",
    tags: doc.tags ?? [],
    readTime: doc.readTime ?? "5 min read",
    publishedAt: toIsoDate(doc.publishedAt),
    updatedAt: toIsoDate(doc._updatedAt ?? doc.publishedAt),
    content: "",
    ogImagePath: cover || `/blog-og/${slug}`,
    author: doc.author ?? defaultAuthor,
    excerpt: doc.excerpt ?? "",
    body: doc.body ?? [],
  };
}

/** Posts published in Sanity, or null when there are none yet (or Sanity can't be reached). */
async function getSanityPosts(): Promise<BlogPost[] | null> {
  const docs = await sanityFetch<SanityPost[]>(postQuery);
  return docs && docs.length ? docs.map(fromSanity) : null;
}

function toIsoDate(value: unknown) {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return new Date(value).toISOString();
  if (
    typeof value === "object" &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    return value.toDate().toISOString();
  }
  return new Date().toISOString();
}

/** Posts written in the code, shown until they are copied into /studio. */
async function getCodePosts(): Promise<BlogPost[]> {
  const { codePosts } = await import("@/content/posts");
  return codePosts.map((p) => ({
    id: `code-${p.slug}`,
    slug: p.slug,
    title: p.title,
    category: p.category,
    tags: p.tags,
    readTime: p.readTime,
    publishedAt: p.publishedAt,
    updatedAt: p.publishedAt,
    content: p.html,
    ogImagePath: `/blog-og/${p.slug}`,
    author: defaultAuthor,
    excerpt: p.excerpt,
  }));
}

/**
 * Blog posts, newest first, as published in /studio. Until any are published there
 * (or if Sanity can't be reached), the launch posts written in content/posts.ts show instead.
 */
export async function getPosts() {
  return (await getSanityPosts()) ?? (await getCodePosts());
}

export async function getPostBySlug(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export function formatPublishedAt(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function postDescription(post: BlogPost, maxLength = 180) {
  const text = (post.excerpt || (post.body?.length ? toPlainText(post.body) : "") || post.content)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "Growth strategy and operations insight from My Lead Partner.";
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trim()}...` : text;
}
