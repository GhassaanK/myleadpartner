import { permanentRedirect } from "next/navigation";

// Case studies moved to /results/[slug].
export default async function CaseStudyRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/results/${slug}`);
}
