import { ogImage, ogSize } from "@/lib/og";

export const alt = "My Lead Partner client results";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: ["Results we can ", "show", "."] });
}
