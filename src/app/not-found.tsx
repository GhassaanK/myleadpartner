import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { ArrowRight, Button, Container, Lead, Serif, rise } from "@/components/site/ui";

// Next.js marks the 404 page noindex by itself.
export const metadata: Metadata = {
  title: "Page not found | My Lead Partner",
};

const links = [
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="pt-16 pb-24 md:pt-28 md:pb-36">
        <Container className="flex flex-col items-center gap-7 text-center">
          <span style={rise(0)} className="rise text-[96px] leading-none font-medium tracking-[-0.05em] text-line md:text-[160px]">
            404
          </span>
          <h1
            style={rise(80)}
            className="rise max-w-[720px] text-[40px] leading-[44px] font-medium tracking-[-0.035em] text-balance md:text-[56px] md:leading-[60px]"
          >
            This page doesn&apos;t <Serif>exist</Serif>.
          </h1>
          <div className="rise" style={rise(160)}>
            <Lead className="text-center">The link may be old, or the page has moved. Here&apos;s where you can go instead.</Lead>
          </div>
          <div style={rise(240)} className="rise flex flex-wrap justify-center gap-3">
            <Button href="/" arrow>
              Back to home
            </Button>
            <Button variant="ghost">Book a call</Button>
          </div>
          <ul style={rise(320)} className="rise mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-line pt-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-muted hover:text-ink">
                  {l.label}
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </PageShell>
  );
}
