import { services, getService } from "@/content/services";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "My Lead Partner service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return ogImage({ title: ["", "My Lead Partner", ""] });
  return ogImage({ title: service.title, footer: service.name });
}
