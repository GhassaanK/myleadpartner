import { industries } from "@/content/home";
import type { HomeContent } from "@/lib/home";
import { CountUp } from "@/components/site/CountUp";
import { Badge, Button, Container, IconTile, Lead, Photo, Reveal, SerifText, rise } from "@/components/site/ui";

export function Hero({ content }: { content: HomeContent["hero"] }) {
  const { stat, booking } = content;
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
          <Photo
            src={content.image}
            alt={content.imageAlt}
            priority
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="aspect-[4/3] w-full md:aspect-[16/7]"
          />

          {stat && (
          <div data-parallax="0.05" data-parallax-max="22" className="float-slow absolute bottom-4 left-4 hidden w-[300px] flex-col gap-3.5 rounded-2xl border border-line bg-surface p-5 shadow-float sm:flex md:bottom-8 md:left-8">
            <span className="text-sm text-ink-subtle">{stat.label}</span>
            <div className="flex items-baseline gap-2.5">
              <span className="text-[44px] leading-[44px] font-medium tracking-[-0.035em]">
                <CountUp value={stat.value} />
              </span>
              {stat.change && <Badge>{stat.change}</Badge>}
            </div>
            <svg viewBox="0 0 260 48" className="h-12 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="var(--color-mint)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,40 40,36 80,38 120,26 160,28 200,14 260,6"
              />
            </svg>
          </div>
          )}

          {booking && (
          <div data-parallax="-0.08" data-parallax-max="22" style={{ animationDelay: "-3s" }} className="float-slow absolute top-4 right-4 hidden w-[280px] items-center gap-3 rounded-2xl border border-line bg-surface px-[18px] py-4 shadow-card md:top-8 md:right-8 md:flex">
            <IconTile name="calendar" />
            <div className="flex flex-col gap-0.5 text-left">
              <span className="text-[15px] font-semibold">{booking.title}</span>
              {booking.detail && <span className="text-[13px] text-ink-subtle">{booking.detail}</span>}
            </div>
          </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function Industries() {
  return (
    <section className="pt-6 pb-4 md:pt-10 md:pb-6">
      <Reveal>
      <Container className="flex flex-col items-center gap-7">
        <p className="text-center text-[17px] text-ink-muted">
          We work with one industry: the people who design, build and furnish spaces.
        </p>
        <ul className="flex flex-wrap justify-center gap-3">
          {industries.map((item) => (
            <li key={item} className="rounded-full border border-line bg-surface px-5 py-3 text-base font-medium">
              {item}
            </li>
          ))}
        </ul>
      </Container>
      </Reveal>
    </section>
  );
}
