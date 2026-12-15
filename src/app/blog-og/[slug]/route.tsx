import { getPostBySlug } from "@/lib/posts";
import { ogImage, splitTitle } from "@/lib/og";

// Preview image for each blog post, linked from the post's metadata.
export const runtime = "nodejs";

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return ogImage({
    title: splitTitle(post?.title ?? titleFromSlug(slug)),
    footer: post?.category ? `Blog: ${post.category}` : "My Lead Partner blog",
  });
}
