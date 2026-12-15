import { ogImage, ogSize } from "@/lib/og";

export const alt = "My Lead Partner blog";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: ["Notes on ", "growing", " a design business."], footer: "My Lead Partner blog" });
}
