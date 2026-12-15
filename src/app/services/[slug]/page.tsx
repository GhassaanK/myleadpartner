import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import {
  ArrowRight,
  Button,
  Check,
  Container,
  H2,
  IconTile,
  Lead,
  Reveal,
  Serif,
  SerifText,
  rise,
  sunkenBand, Stagger } from "@/components/site/ui";
import { services } from "@/content/services";
import { getServiceContent, getServices } from "@/lib/services";
import { clip, fitTitle, pageMetadata } from "@/lib/pages";
import { siteUrl } from "@/lib/site";

// Edits published in /studio show within a minute.
export const revalidate = 60;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceContent(slug);
  if (!service) return { title: "Service not found | My Lead Partner" };
  return pageMetadata(`${siteUrl}/services/${service.slug}`, {
    title: fitTitle(`${service.name} for interior and renovation firms`),
    description: clip(service.lead),
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getServices();
  const service = all.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = all.filter((s) => s.slug !== service.slug);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${siteUrl}/services/${service.slug}` },
    ],
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.lead,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "My Lead Partner", url: siteUrl },
    areaServed: ["Canada", "United States"],
    audience: { "@type": "BusinessAudience", name: "Interior design, renovation, kitchen, furniture and architecture firms" },
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <section className="pt-14 pb-16 md:pt-24 md:pb-24">
        <Container className="grid items-end gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <h1
              style={rise(0)}
              className="rise text-[42px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[64px] md:leading-[66px]"
            >
              <SerifText text={service.headline} />
            </h1>
            <div className="rise" style={rise(120)}>
              <Lead>{service.lead}</Lead>
            </div>
            <div className="rise flex flex-wrap gap-3" style={rise(220)}>
              <Button arrow>Book a 30-minute call</Button>
              <Button href="/#pricing" variant="ghost">
                See pricing
              </Button>
            </div>
          </div>

          <div
            style={rise(320)}
            className="rise flex flex-col gap-5 rounded-3xl border border-line bg-surface p-8 shadow-card"
          >
            <IconTile name={service.icon} />
            <div className="flex flex-col gap-1">
              <span className="text-[15px] font-semibold">{service.plan}</span>
              <span className="text-[15px] leading-[23px] text-ink-muted">{service.price}</span>
            </div>
            <p className="border-t border-line pt-5 text-sm leading-[22px] text-ink-subtle">
              Month to month. Cancel anytime. Your accounts stay in your name.
            </p>
            <Link
              href="/#pricing"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-mint-ink hover:text-ink"
            >
              Compare plans
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" style={sunkenBand()}>
        <Container className="flex flex-col gap-12">
          <Reveal>
            <H2 className="max-w-[760px]">
              What you <Serif>get</Serif>
            </H2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.deliverables.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-7 shadow-card"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-mint-soft text-mint-ink">
                    <Check size={16} />
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="text-[15px] leading-6 text-ink-muted">{item.body}</p>
                </article>
              ))}
            </Stagger>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <H2 className="max-w-[760px]">
              How it <Serif>works</Serif>
            </H2>
          </Reveal>
          <Stagger as="ol" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {service.steps.map((step, i) => (
                <div
                  key={step.title}
                  className={`flex flex-col gap-3 border-t-2 pt-5 ${
                    i === service.steps.length - 1 ? "border-mint" : "border-ink"
                  }`}
                >
                  <span className="text-sm font-semibold text-mint-ink">Step {i + 1}</span>
                  <h3 className="text-[21px] font-semibold">{step.title}</h3>
                  <p className="text-[15px] leading-6 text-ink-muted">{step.body}</p>
                </div>
              ))}
            </Stagger>
        </Container>
      </section>

      <section className="py-20 md:py-28" style={sunkenBand()}>
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <Reveal>
            <H2>
              Common <Serif>questions</Serif>
            </H2>
          </Reveal>
          <Stagger as="dl" className="flex flex-col">
              {service.faqs.map((item) => (
                <div key={item.q} className="flex flex-col gap-2 border-b border-line py-[22px] last:border-b-0">
                  <dt className="text-[19px] font-semibold">{item.q}</dt>
                  <dd className="text-base leading-[25px] text-ink-muted">{item.a}</dd>
                </div>
              ))}
            </Stagger>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <Reveal>
            <H2 className="max-w-[760px]">
              The rest of the <Serif>system</Serif>
            </H2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
                >
                  <IconTile name={s.icon} />
                  <div className="flex flex-col gap-1">
                    <span className="text-[19px] font-semibold">{s.name}</span>
                    <span className="text-[15px] leading-6 text-ink-muted">{s.short}</span>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-2 text-[15px] font-medium text-mint-ink">
                    Learn more
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </Stagger>
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
