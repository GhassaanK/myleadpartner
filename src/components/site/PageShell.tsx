import type { ReactNode } from "react";
import { FloatingCta } from "./FloatingCta";
import { PageMotion } from "./PageMotion";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Header, footer, smooth scrolling, reveals and the corner booking card for every inner page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <PageMotion />
      <SiteHeader />
      <main className="page-fade">{children}</main>
      <SiteFooter />
      <FloatingCta />
    </>
  );
}
