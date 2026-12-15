import type { Metadata } from "next";
import { PageShell } from "@/components/site/PageShell";
import { Container, Reveal, Serif, rise } from "@/components/site/ui";
import { prose } from "@/lib/prose";
import { RichText } from "@/components/site/RichText";
import { getPrivacy, monthYear, pageMetadata } from "@/lib/pages";
import { siteUrl } from "@/lib/site";

// Edits published in /studio show within a minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const privacy = await getPrivacy();
  return pageMetadata(`${siteUrl}/privacy`, privacy.seo);
}

export default async function PrivacyPage() {
  const privacy = await getPrivacy();
  return (
    <PageShell>
      <section className="pt-14 pb-10 md:pt-24 md:pb-14">
        <Container className="flex max-w-[860px] flex-col gap-5">
          <h1
            style={rise(0)}
            className="rise text-[42px] leading-[46px] font-medium tracking-[-0.035em] md:text-[64px] md:leading-[66px]"
          >
            Privacy <Serif>policy</Serif>
          </h1>
          <p style={rise(100)} className="rise border-t border-line pt-5 text-[14px] text-ink-subtle">
            Last updated {monthYear(privacy.updated)}
          </p>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container className="max-w-[860px]">
          <Reveal>
            {privacy.body ? (
              <RichText value={privacy.body} />
            ) : (
              <div className={prose} dangerouslySetInnerHTML={{ __html: privacy.html }} />
            )}
                    </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
