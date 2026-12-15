import { permanentRedirect } from "next/navigation";

// Case studies moved to /results.
export default function CaseStudiesRedirect() {
  permanentRedirect("/results");
}
