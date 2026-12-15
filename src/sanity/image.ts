import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Image URL from Sanity's image CDN, resized and in a modern format, respecting the focus point set in the editor. */
export function imageUrl(source: SanityImageSource | null | undefined, width = 2000) {
  if (!source) return "";
  return builder.image(source).width(width).fit("max").auto("format").quality(82).url();
}
