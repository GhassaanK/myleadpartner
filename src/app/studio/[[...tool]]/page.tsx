import { NextStudio } from "next-sanity/studio";
import config from "@/sanity/config";

// The editor is a single-page app: serve one static shell for every /studio route.
export const dynamic = "force-static";

// Sanity's recommended metadata and viewport for the editor (includes noindex).
export { metadata, viewport } from "next-sanity/studio";

// The editor theme is light only. Without this, a computer set to dark mode turns Sanity's newer
// text colours light, and field labels become pale grey on white.
const lightOnly = `:root{color-scheme:light}@media (prefers-color-scheme:dark){:root{--lightningcss-light:initial;--lightningcss-dark: ;}}`;

export default function StudioPage() {
  return (
    <>
      <style>{lightOnly}</style>
      <NextStudio config={config} />
    </>
  );
}
