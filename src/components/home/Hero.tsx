import Link from "next/link";
import { industries, resultsStrip } from "@/content/home";
import type { HomeContent } from "@/lib/home";
import { HeroVideo } from "./HeroVideo";
import { RotatingHeadline } from "./RotatingHeadline";
import { CountUp } from "@/components/site/CountUp";
import { ArrowRight, Button, Container, Lead, Reveal, SerifText, rise } from "@/components/site/ui";

export function Hero({ content }: { content: HomeContent["hero"] }) {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-16 md:pt-14 lg:pt-16 lg:pb-20">
      {/* Backdrop: a faint drafting grid that fades in from the top and out at the edges */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] md:h-[860px]">
        <div
          data-parallax="0.04"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(11,23,18,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,23,18,0.075) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            backgroundPosition: "center top",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 62%, transparent 100%), radial-gradient(ellipse 72% 70% at 50% 45%, #000 30%, transparent 80%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 62%, transparent 100%), radial-gradient(ellipse 72% 70% at 50% 45%, #000 30%, transparent 80%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />
      </div>

      {/* Stacked and centered on phones and tablets; text left, video right from laptop size up */}
      <Container className="grid items-center gap-10 md:gap-12 lg:items-start lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 xl:gap-20">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <h1
            style={rise(0)}
            className="rise max-w-[980px] text-[44px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[72px] md:leading-[74px] md:tracking-[-0.0375em] lg:text-[52px] lg:leading-[56px] xl:text-[62px] xl:leading-[66px]"
          >
            {/* The animated version only replaces the default headline; anything edited in /studio shows as written */}
            {content.headline.trim() === "More *booked* consultations for interior design and renovation firms." ? (
              <RotatingHeadline />
            ) : (
              <SerifText text={content.headline} />
            )}
          </h1>
          <div className="rise" style={rise(120)}>
            <Lead className="text-center lg:text-left">{content.intro}</Lead>
          </div>
          {/* Buttons and price line kept together as one call to action */}
          <div className="rise flex flex-col items-center gap-3.5 lg:items-start" style={rise(240)}>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button arrow>Book a 30-minute call</Button>
              <Button href="#pricing" variant="ghost">
                See pricing
              </Button>
            </div>
            <p className="text-sm text-ink-subtle">{content.note}</p>
          </div>
        </div>

        {/* Top of the card lines up with the top of the headline on wide screens */}
        <div className="rise lg:w-[400px] lg:pt-2 xl:w-[440px]" style={rise(420)}>
          <HeroVideo />
        </div>
      </Container>
    </section>
  );
}

/** Proof within the first scroll: one client's published campaign numbers, labelled as such. */
export function ResultsStrip() {
  return (
    <section className="pb-10 md:pb-14">
      <Container>
        <Reveal className="flex flex-col gap-6 rounded-3xl border border-line bg-sunken px-6 py-7 md:px-10 md:py-9">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4">
            {resultsStrip.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm leading-5 text-ink-muted">{stat.label}</dt>
                <dd className="order-1 text-[36px] leading-[40px] font-medium tracking-[-0.035em] text-mint-ink md:text-[48px] md:leading-[50px]">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-5 text-sm text-ink-subtle">
            {resultsStrip.source}
            <Link href={resultsStrip.href} className="group inline-flex items-center gap-1.5 font-medium text-mint-ink">
              View case study
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

export function Industries() {
  return (
    <section className="pb-4 md:pb-6">
      <Reveal>
        <Container className="flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-5">
          <p className="text-center text-[15px] text-ink-muted">We work with</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {industries.map((item) => (
              <li key={item} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
