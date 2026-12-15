import { ogImage, ogSize } from "@/lib/og";

export const alt = "My Lead Partner, growth partner for interior and renovation firms";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  // Same card as the homepage; this file only exists because the page sets its own share title.

  return ogImage({ title: ["More ", "booked", " consultations for interior design and renovation firms."] });
}
