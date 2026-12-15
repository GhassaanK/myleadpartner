import Link from "next/link";
import { CountUp } from "@/components/site/CountUp";
import { otherWork } from "@/content/home";
import type { HomeContent } from "@/lib/home";
import { ArrowRight, Button, Container, H2, Lead, Photo, Reveal, Serif, SerifText, Stagger, sunkenBand } from "@/components/site/ui";

export function FeaturedCase({ content }: { content: HomeContent["featured"] }) {
  const quote = content.quote;
  return (
    <section id="work" className="pt-4 pb-16 md:pt-6 md:pb-24" style={sunkenBand({ fadeIn: false, fadeOut: true })}>
      <Container>
        <Reveal>
        <div className="grid gap-10 rounded-3xl bg-inverse p-6 text-on-inverse md:p-14 lg:grid-cols-2 lg:gap-12">
          <Photo
            src={content.image}
            alt={content.imageAlt}
            dark
            sizes="(min-width: 1024px) 520px, 100vw"
            className="min-h-[300px] rounded-2xl md:min-h-[420px]"
          />
          <div className="flex flex-col gap-[22px]">
            <h2 className="text-[34px] leading-[38px] font-medium tracking-[-0.035em] text-balance md:text-[44px] md:leading-[48px]">
              <SerifText text={content.headline} className="text-mint-light" />
            </h2>
            {content.paragraphs.map((p) => (
              <p key={p} className="text-[17px] leading-[27px] text-on-inverse-muted">
                {p}
              </p>
            ))}
            <dl className="grid grid-cols-3 gap-4 border-t border-inverse-line pt-6">
              {content.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1.5">
                  <dt className="order-2 text-sm leading-5 text-on-inverse-muted">{stat.label}</dt>
                  <dd className="order-1 text-[32px] leading-9 font-medium tracking-[-0.035em] text-mint md:text-[42px] md:leading-[44px]">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <figure className="flex flex-col gap-4 rounded-2xl bg-inverse-raised p-6">
              <blockquote className="text-[17px] leading-[27px] text-on-inverse">&ldquo;{quote.text}&rdquo;</blockquote>
              <figcaption className="flex flex-col text-[14px] leading-5">
                <span className="font-semibold text-on-inverse">{quote.name}</span>
                <span className="text-on-inverse-muted">{quote.role}</span>
              </figcaption>
            </figure>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href={content.href}
                className="group inline-flex items-center gap-2 text-base font-medium text-canvas hover:text-mint-light"
              >
                Read the full case study
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/results"
                className="group inline-flex items-center gap-2 text-base font-medium text-on-inverse-muted hover:text-canvas"
              >
                View all results
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function MoreWork() {
  return (
    <section className="pb-16 md:pb-24">
      <Container className="flex flex-col gap-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[720px] flex-col gap-4">
            <H2>
              The same system, <Serif>proven</Serif> in other industries
            </H2>
            <Lead>
              Before we went all in on interior and renovation, we ran growth for real estate, events and retail
              businesses. Different trades, same job: turn attention into booked conversations.
            </Lead>
          </div>
          <Button href="/results" variant="ghost">
            See all work
          </Button>
        </Reveal>
        {/* One card sits side by side (image and text); two or three share a row. */}
        <Stagger
          className={`grid gap-5 ${otherWork.length === 1 ? "" : otherWork.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
        >
          {otherWork.map((item) => (
            <article
              key={item.client}
              className={`flex overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float ${
                otherWork.length === 1 ? "flex-col md:grid md:grid-cols-[1.4fr_1fr]" : "flex-col"
              }`}
            >
              <Photo
                src={item.image}
                alt=""
                sizes={otherWork.length === 1 ? "(min-width: 768px) 700px, 100vw" : "(min-width: 768px) 380px, 100vw"}
                className={`aspect-[16/10] w-full ${otherWork.length === 1 ? "md:aspect-[2/1]" : ""}`}
                imgClassName="object-left-top"
              />
              <div className={`flex flex-col gap-2.5 p-6 ${otherWork.length === 1 ? "md:justify-center md:p-10" : ""}`}>
                <span className="text-[13px] text-ink-subtle">{item.industry}</span>
                <h3 className="text-[21px] font-semibold">{item.client}</h3>
                <p className="text-[15px] leading-6 text-ink-muted">{item.work}</p>
                <span className="text-2xl font-medium tracking-[-0.025em] text-mint-ink">
                  <CountUp value={item.stat} />
                </span>
              </div>
            </article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
