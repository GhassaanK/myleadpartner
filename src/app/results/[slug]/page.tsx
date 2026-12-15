import type { Metadata } from "next";
import { CountUp } from "@/components/site/CountUp";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { CaseCover } from "@/components/site/ResultCard";
import { ArrowRight, Container, Lead, Reveal, rise } from "@/components/site/ui";
import { caseStudyDescription, getResult, getResults } from "@/lib/case-studies";
import { RichText } from "@/components/site/RichText";
import { prose } from "@/lib/prose";
import { clip, fitTitle } from "@/lib/pages";
import { siteName, siteUrl } from "@/lib/site";

// Content can change in the editor (Sanity): check for updates at most once a minute.
export const revalidate = 60;

export async function generateStaticParams() {
  const results = await getResults();
  return results.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = await getResult(slug);
  if (!study) return { title: "Case study not found | My Lead Partner" };
  const url = `${siteUrl}/results/${study.slug}`;
  const description = clip(caseStudyDescription(study, 400));
  return {
    title: { absolute: fitTitle(study.title) },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: study.title,
      description,
      url,
      type: "article",
      siteName,
      publishedTime: study.publishedAt,
    },
    twitter: { card: "summary_large_image", title: study.title, description },
  };
}

export default async function ResultPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getResult(slug);
  if (!study) notFound();

  const others = (await getResults()).filter((r) => r.slug !== study.slug).slice(0, 2);
  const facts = [
    { label: "Client", value: study.client },
    { label: "Industry", value: study.category },
    { label: "Services", value: study.services.join(", ") },
    { label: "Timeline", value: study.duration },
  ].filter((f) => f.value);

  const url = `${siteUrl}/results/${study.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: clip(caseStudyDescription(study, 400)),
    datePublished: study.publishedAt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(study.coverImagePath ? { image: study.coverImagePath.startsWith("http") ? study.coverImagePath : `${siteUrl}${study.coverImagePath}` } : {}),
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization`, "@type": "Organization", name: siteName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/mlp-logo-ink.png` } },
    about: study.client,
    inLanguage: "en-CA",
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Results", item: `${siteUrl}/results` },
      { "@type": "ListItem", position: 3, name: study.client, item: url },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article>
        <section className="pt-12 pb-12 md:pt-20 md:pb-16">
          <Container className="flex flex-col gap-10">
            <Link
              href="/results"
              style={rise(0)}
              className="rise group inline-flex w-fit items-center gap-2 text-[15px] font-medium text-ink-muted hover:text-ink"
            >
              <ArrowRight className="rotate-180 transition-transform group-hover:-translate-x-0.5" />
              All results
            </Link>
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div className="flex flex-col gap-6">
                <h1
                  style={rise(80)}
                  className="rise text-[38px] leading-[42px] font-medium tracking-[-0.035em] text-balance md:text-[56px] md:leading-[60px]"
                >
                  {study.title}
                </h1>
                {study.summary && (
                  <div className="rise" style={rise(180)}>
                    <Lead>{study.summary}</Lead>
                  </div>
                )}
              </div>
              <dl
                style={rise(260)}
                className="rise flex h-fit flex-col rounded-3xl border border-line bg-surface p-7 shadow-card"
              >
                {facts.map((f, i) => (
                  <div key={f.label} className={`flex flex-col gap-1 py-4 ${i > 0 ? "border-t border-line" : "pt-0"} last:pb-0`}>
                    <dt className="text-[13px] text-ink-subtle">{f.label}</dt>
                    <dd className="text-[16px] font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>

        <section className="pb-14 md:pb-20">
          <Container className="flex flex-col gap-5">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2.5 shadow-hero">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[18px]">
                  <CaseCover study={study} />
                </div>
              </div>
            </Reveal>
            {study.highlightMetrics.length > 0 && (
              <Reveal delay={100}>
                <dl
                  className={`grid grid-cols-2 gap-3 sm:gap-5 ${study.highlightMetrics.length > 2 ? "lg:grid-cols-4" : ""}`}
                >
                  {study.highlightMetrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-7">
                      <dd className="order-1 text-[34px] leading-[38px] font-medium tracking-[-0.04em] text-mint-ink sm:text-[44px] sm:leading-[48px]">
                        <CountUp value={m.value} />
                      </dd>
                      <dt className="order-2 text-[14px] leading-5 text-ink-muted sm:text-[15px] sm:leading-[22px]">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </Container>
        </section>

        {(study.content || study.body?.length) && (
          <section className="pb-16 md:pb-24">
            <Container>
              <Reveal>
                {study.body?.length ? (
                  <div className="mx-auto max-w-[720px]">
                    <RichText value={study.body} />
                  </div>
                ) : (
                  <div className={`mx-auto ${prose}`} dangerouslySetInnerHTML={{ __html: study.content }} />
                )}
              </Reveal>
            </Container>
          </section>
        )}

        {study.galleryImages.length > 0 && (
          <section className="pb-16 md:pb-24">
            <Container>
              <Reveal>
                <div className="grid gap-5 md:grid-cols-2">
                  {study.galleryImages.map((src) => (
                    <div key={src} className="overflow-hidden rounded-3xl border border-line bg-surface p-2.5 shadow-card">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`${study.client} project`}
                          loading="lazy"
                          data-parallax-img
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </Container>
          </section>
        )}
      </article>

      {others.length > 0 && (
        <section className="border-t border-line py-16 md:py-20">
          <Container className="flex flex-col gap-8">
            <Reveal>
              <h2 className="text-[30px] leading-[36px] font-medium tracking-[-0.03em] md:text-[36px]">More results</h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="grid gap-5 md:grid-cols-2">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/results/${o.slug}`}
                    className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-3 shadow-card sm:gap-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
                  >
                    <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-2xl sm:w-36">
                      <CaseCover study={o} className="text-[11px]" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-1.5 pr-3">
                      <span className="text-[13px] text-ink-subtle">{o.client}</span>
                      <span className="text-[16px] leading-[22px] font-semibold text-balance sm:text-[17px] sm:leading-[24px]">{o.title}</span>
                    </div>
                    <ArrowRight className="mr-2 ml-auto shrink-0 sm:mr-3 text-ink-subtle transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <CtaBand />
    </PageShell>
  );
}
