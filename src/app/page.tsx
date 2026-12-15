import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { PageMotion } from "@/components/site/PageMotion";
import { FloatingCta } from "@/components/site/FloatingCta";
import { Hero, Industries } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { System } from "@/components/home/System";
import { Process } from "@/components/home/Process";
import { FeaturedCase, MoreWork } from "@/components/home/Work";
import { Comparison, Pricing } from "@/components/home/Pricing";
import { Faq, Fit } from "@/components/home/Fit";
import { FinalCta } from "@/components/home/FinalCta";
import { getHomeContent } from "@/lib/home";
import { getHomeSeo, pageMetadata } from "@/lib/pages";
import { getPricing } from "@/lib/pricing";
import { contactEmail, siteName, siteUrl } from "@/lib/site";

// The site-wide title and description, unless changed in /studio under Homepage.
const homeSeo = {
  title: "Interior design and renovation marketing | My Lead Partner",
  description:
    "Meta and Google ads, Google Business Profile, websites and appointment setting that book site visits for interior designers, renovation and kitchen firms.",
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getHomeSeo(homeSeo);
  return { ...pageMetadata(siteUrl, seo), title: { absolute: seo.title } };
}

// Who the business is. Only facts shown on the site: no address, phone or social profiles yet.
// Add social profile URLs to sameAs once they are final.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/mlp-logo-ink.png`,
  email: contactEmail,
  description:
    "Growth partner for interior designers, renovation contractors, kitchen and furniture makers and architects: Meta and Google ads, Google Business Profile, websites and appointment setting run as one system.",
  areaServed: ["Canada", "United States"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en-CA",
};

// Edits published in /studio show within a minute.
export const revalidate = 60;

export default async function Home() {
  const [content, pricing] = await Promise.all([getHomeContent(), getPricing()]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <PageMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SiteHeader />
      <main className="page-fade">
        <Hero content={content.hero} />
        <Industries />
        <Problem />
        <System />
        <Process />
        <FeaturedCase content={content.featured} />
        <MoreWork />
        <Pricing content={pricing} />
        <Comparison comparison={pricing.comparison} />
        <Fit />
        <Faq faqs={content.faqs} />
        <FinalCta />
      </main>
      <SiteFooter />
      <FloatingCta />
    </>
  );
}
