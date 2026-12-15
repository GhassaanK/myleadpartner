import { ogImage, ogSize } from "@/lib/og";

export const alt = "My Lead Partner services";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: ["Five parts, one ", "system", "."] });
}
