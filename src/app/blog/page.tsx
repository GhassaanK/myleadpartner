import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { ArrowRight, Container, Lead, Serif, Stagger, rise } from "@/components/site/ui";
import { formatPublishedAt, getPosts, postDescription } from "@/lib/posts";
import { pageMetadata } from "@/lib/pages";
import { siteUrl } from "@/lib/site";

// Content can change in the editor (Sanity): check for updates at most once a minute.
export const revalidate = 60;

const description =
  "Practical notes on ads, Google Business Profile, social and websites for interior design and renovation businesses.";

export const metadata: Metadata = pageMetadata(`${siteUrl}/blog`, {
  title: "Design and renovation marketing blog | My Lead Partner",
  description,
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <PageShell>
      <section className="pt-14 pb-12 md:pt-24 md:pb-16">
        <Container className="flex flex-col gap-6">
          <h1
            style={rise(0)}
            className="rise max-w-[820px] text-[42px] leading-[46px] font-medium tracking-[-0.035em] text-balance md:text-[64px] md:leading-[66px]"
          >
            Notes on <Serif>growing</Serif> a design business.
          </h1>
          <div className="rise" style={rise(120)}>
            <Lead>{description}</Lead>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          {posts.length > 0 ? (
            <Stagger className="grid gap-5 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-4 rounded-3xl border border-line bg-surface p-7 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-float md:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-sunken px-3 py-1.5 text-[13px] font-medium text-ink-muted">
                      {post.category}
                    </span>
                    <span className="text-[13px] text-ink-subtle">{post.readTime}</span>
                  </div>
                  <h2 className="text-[24px] leading-[30px] font-medium tracking-[-0.025em] text-balance">{post.title}</h2>
                  <p className="text-[15px] leading-6 text-ink-muted">{postDescription(post, 160)}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-5 text-[14px]">
                    <span className="text-ink-subtle">{formatPublishedAt(post.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-mint-ink">
                      Read article
                      <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </Stagger>
          ) : (
            <div className="rise flex flex-col items-start gap-2 rounded-3xl border border-line bg-surface p-8 shadow-card" style={rise(220)}>
              <span className="text-[19px] font-semibold">The first articles are on the way.</span>
              <span className="text-[15px] leading-6 text-ink-muted">
                In the meantime, book a call and ask us anything about your marketing.
              </span>
            </div>
          )}
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
