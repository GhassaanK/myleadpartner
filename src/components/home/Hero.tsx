import Link from "next/link";
import { industries, resultsStrip } from "@/content/home";
import type { HomeContent } from "@/lib/home";
import { HeroVideo } from "./HeroVideo";
import { ArrowRight, Button, Container, Lead, Reveal, SerifText, rise } from "@/components/site/ui";

export function Hero({ content }: { content: HomeContent["hero"] }) {
  return (
    <section className="pt-20 pb-16 md:pt-28">
      <Container className="flex flex-col items-center gap-7 text-center">
        <h1 style={rise(0)} className="rise max-w-[980px] text-[44px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[80px] md:leading-[80px] md:tracking-[-0.0375em]">
          <SerifText text={content.headline} />
        </h1>
        <div className="rise" style={rise(120)}>
          <Lead className="text-center">{content.intro}</Lead>
        </div>
        <div className="rise flex flex-wrap justify-center gap-3" style={rise(240)}>
          <Button arrow>Book a 30-minute call</Button>
          <Button href="#pricing" variant="ghost">
            See pricing
          </Button>
        </div>
        <p className="rise text-sm text-ink-subtle" style={rise(320)}>{content.note}</p>
      </Container>

      <Container className="mt-14 md:mt-[72px]">
        <div className="rise relative overflow-hidden rounded-3xl shadow-hero" style={rise(420)}>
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
        <Reveal className="flex flex-col gap-5 border-y border-line py-7 md:py-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
            {resultsStrip.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm leading-5 text-ink-muted">{stat.label}</dt>
                <dd className="order-1 text-[34px] leading-[38px] font-medium tracking-[-0.035em] md:text-[44px] md:leading-[46px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-subtle">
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
