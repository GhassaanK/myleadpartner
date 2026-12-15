import { ogImage, ogSize } from "@/lib/og";

export const alt = "About My Lead Partner";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: ["We only work with people who ", "build", " spaces."] });
}
