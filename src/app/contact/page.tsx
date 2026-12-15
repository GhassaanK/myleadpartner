import { permanentRedirect } from "next/navigation";

// The contact page was replaced by the booking calendar on the homepage.
// next.config.ts also redirects /contact, so this only runs as a fallback.
export default function ContactRedirect() {
  permanentRedirect("/#book");
}
