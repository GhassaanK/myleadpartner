import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { PageShell } from "@/components/site/PageShell";
import { ArrowRight, Container, Reveal, Stagger, rise } from "@/components/site/ui";
import { formatPublishedAt, getPostBySlug, getPosts, postDescription } from "@/lib/posts";
import { RichText } from "@/components/site/RichText";
import { prose } from "@/lib/prose";
import { defaultAuthor, siteName, siteUrl } from "@/lib/site";

// Content can change in the editor (Sanity): check for updates at most once a minute.
export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found | My Lead Partner" };

  const url = `${siteUrl}/blog/${post.slug}`;
  const description = postDescription(post);
  const image = post.ogImagePath || `/blog-og/${post.slug}`;
  // Google shows about 60 characters: add the brand only when the title leaves room for it.
  const branded = `${post.title} | ${siteName}`;
  return {
    title: { absolute: branded.length <= 60 ? branded : post.title },
    description,
    authors: [{ name: post.author || defaultAuthor }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      url,
      type: "article",
      siteName,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author || defaultAuthor],
      tags: post.tags,
      section: post.category,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description, images: [image] },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const url = `${siteUrl}/blog/${post.slug}`;
  const image = post.ogImagePath?.startsWith("http") ? post.ogImagePath : `${siteUrl}${post.ogImagePath || `/blog-og/${post.slug}`}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: postDescription(post),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: post.author || defaultAuthor, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization`, "@type": "Organization", name: siteName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/mlp-logo-ink.png` } },
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-CA",
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };
  // Three more to read: same topic first, then the newest.
  const all = await getPosts();
  const others = all.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article>
        <header className="pt-12 pb-10 md:pt-20 md:pb-14">
          <Container className="flex max-w-[860px] flex-col gap-7">
            <Link
              href="/blog"
              style={rise(0)}
              className="rise group inline-flex w-fit items-center gap-2 text-[15px] font-medium text-ink-muted hover:text-ink"
            >
              <ArrowRight className="rotate-180 transition-transform group-hover:-translate-x-0.5" />
              All articles
            </Link>
            <div style={rise(60)} className="rise flex flex-wrap items-center gap-3 text-[14px] text-ink-subtle">
              <span className="rounded-full bg-sunken px-3 py-1.5 text-[13px] font-medium text-ink-muted">
                {post.category}
              </span>
              <span>{post.readTime}</span>
            </div>
            <h1
              style={rise(120)}
              className="rise text-[36px] leading-[40px] font-medium tracking-[-0.035em] text-balance md:text-[52px] md:leading-[56px]"
            >
              {post.title}
            </h1>
            <div style={rise(200)} className="rise flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-5 text-[14px]">
              <span className="text-ink">{post.author || defaultAuthor}</span>
              <span className="text-ink-subtle">{formatPublishedAt(post.publishedAt)}</span>
            </div>
          </Container>
        </header>

        <section className="pb-16 md:pb-24">
          <Container className="max-w-[860px]">
            <Reveal>
              {post.body?.length ? (
                <RichText value={post.body} />
              ) : (
                <div className={prose} dangerouslySetInnerHTML={{ __html: post.content }} />
              )}
            </Reveal>
          </Container>
        </section>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line py-16 md:py-24">
          <Container className="flex flex-col gap-10">
            <Reveal>
              <h2 className="text-[30px] leading-9 font-medium tracking-[-0.03em] md:text-[38px] md:leading-[44px]">Keep reading</h2>
            </Reveal>
            <Stagger className="grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
                >
                  <span className="text-[13px] text-ink-subtle">{r.category}</span>
                  <h3 className="text-[19px] leading-[26px] font-semibold tracking-[-0.01em] text-balance">{r.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-mint-ink">
                    Read
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </Stagger>
          </Container>
        </section>
      )}

      <CtaBand />
    </PageShell>
  );
}
