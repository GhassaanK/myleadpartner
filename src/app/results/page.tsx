import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { ResultCard } from "@/components/site/ResultCard";
import { Container, Lead, Reveal, Serif, rise } from "@/components/site/ui";
import { getResults } from "@/lib/case-studies";
import { siteUrl } from "@/lib/site";

// Content can change in the editor (Sanity): check for updates at most once a minute.
export const revalidate = 60;

const title = "Client results and case studies | My Lead Partner";
const description =
  "Case studies from the businesses we've grown: what was broken, what we changed and what it brought in.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/results` },
  openGraph: { title, description, url: `${siteUrl}/results`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default async function ResultsPage() {
  const results = await getResults();

  return (
    <PageShell>
      <section className="pt-14 pb-12 md:pt-24 md:pb-16">
        <Container className="flex max-w-[1200px] flex-col gap-6">
          <h1
            style={rise(0)}
            className="rise max-w-[820px] text-[42px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[64px] md:leading-[66px]"
          >
            Results we can <Serif>show</Serif>.
          </h1>
          <div className="rise" style={rise(120)}>
            <Lead>What was broken, what we changed and what it brought in. Every case, start to finish.</Lead>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container className="flex flex-col gap-8 md:gap-10">
          {results.map((study, i) => (
            <Reveal key={study.slug} delay={i === 0 ? 200 : 0}>
              <ResultCard study={study} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
