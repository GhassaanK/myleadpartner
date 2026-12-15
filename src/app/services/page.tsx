import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { ArrowRight, Container, IconTile, Lead, Serif, Stagger, rise } from "@/components/site/ui";
import { getServices } from "@/lib/services";
import { siteUrl } from "@/lib/site";

const title = "Services for interior and renovation firms | My Lead Partner";
const description =
  "Meta ads, Google Ads, Google Business Profile, websites and appointment setting, run as one system to book site visits for design and renovation firms.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/services` },
  openGraph: { title, description, url: `${siteUrl}/services`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// Edits published in /studio show within a minute.
export const revalidate = 60;

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <PageShell>
      <section className="pt-14 pb-16 md:pt-24 md:pb-24">
        <Container className="flex flex-col gap-12">
          <div className="flex max-w-[820px] flex-col gap-6">
            <h1
              style={rise(0)}
              className="rise text-[42px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[64px] md:leading-[66px]"
            >
              Five parts, one <Serif>system</Serif>.
            </h1>
            <div className="rise" style={rise(120)}>
              <Lead>
                Each part works on its own. Together they put you in front of homeowners on Google and Instagram,
                back that up with strong reviews and a website that makes booking easy, and on Growth, book the visit
                for you.
              </Lead>
            </div>
          </div>
          <Stagger className="grid gap-5 md:grid-cols-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
                >
                  <div className="flex items-start justify-between gap-4">
                    <IconTile name={s.icon} />
                    <span className="rounded-full bg-sunken px-3 py-1.5 text-[13px] font-medium text-ink-muted">
                      {s.plan}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{s.name}</h2>
                    <p className="text-base leading-[25px] text-ink-muted">{s.lead}</p>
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
