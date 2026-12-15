import { getResult, getResults } from "@/lib/case-studies";
import { ogImage, ogSize, splitTitle } from "@/lib/og";

export const alt = "My Lead Partner case study";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const results = await getResults();
  return results.map((r) => ({ slug: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getResult(slug);
  if (!study) return ogImage({ title: ["Client ", "results", ""] });
  return ogImage({ title: splitTitle(study.title), footer: `Case study: ${study.client}` });
}
