import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { Check, Container, H2, Lead, Reveal, SerifText, rise, sunkenBand, Stagger } from "@/components/site/ui";
import { getAbout, pageMetadata } from "@/lib/pages";
import { siteUrl } from "@/lib/site";

// Edits published in /studio show within a minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAbout();
  return pageMetadata(`${siteUrl}/about`, about.seo);
}

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <PageShell>
      <section className="pt-14 pb-16 md:pt-24 md:pb-24">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-[860px] flex-col gap-6">
            <h1
              style={rise(0)}
              className="rise text-[42px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[64px] md:leading-[66px]"
            >
              <SerifText text={about.headline} />
            </h1>
            <div className="rise" style={rise(120)}>
              <Lead>{about.intro}</Lead>
            </div>
          </div>
          <ul className="rise flex flex-wrap gap-3" style={rise(220)}>
            {about.industries.map((item) => (
              <li key={item} className="rounded-full border border-line bg-surface px-5 py-3 text-base font-medium">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <H2>
              <SerifText text={about.storyHeading} />
            </H2>
          </Reveal>
          <Stagger className="flex flex-col gap-5 text-lg leading-[29px] text-ink-muted">
              {about.story.map((paragraph, i) => (
                <p key={i} className={i === about.story.length - 1 && about.story.length > 1 ? "font-medium text-ink" : ""}>
                  {paragraph}
                </p>
              ))}
            </Stagger>
        </Container>
      </section>

      <section className="py-20 md:py-28" style={sunkenBand()}>
        <Container className="flex flex-col gap-12">
          <Reveal>
            <H2 className="max-w-[760px]">
              <SerifText text={about.workHeading} />
            </H2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {about.principles.map((p) => (
                <article key={p.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-7 shadow-card">
                  <span className="flex size-8 items-center justify-center rounded-full bg-mint-soft text-mint-ink">
                    <Check size={16} />
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{p.title}</h3>
                  <p className="text-[15px] leading-6 text-ink-muted">{p.body}</p>
                </article>
              ))}
            </Stagger>
        </Container>
      </section>

      {/* Team section goes here later: who's who, with photos. */}

      <CtaBand title={<SerifText text={about.ctaTitle} />} body={about.ctaBody} />
    </PageShell>
  );
}
