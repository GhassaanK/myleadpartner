import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import { siteName, siteUrl } from "@/lib/site";
import { Analytics } from "@/components/site/Analytics";
import { PageTransition } from "@/components/site/PageTransition";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { introBootScript, revealBootScript } from "@/lib/motion";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f7f9f8",
};

const description =
  "Growth partner for interior designers, renovation contractors, kitchen and furniture makers. Meta and Google ads, Google Business Profile, websites and appointment setting, run as one system to book more site visits.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "My Lead Partner | Growth partner for interior and renovation firms",
  description,
  openGraph: {
    title: "My Lead Partner | Growth partner for interior and renovation firms",
    description,
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Lead Partner | Growth partner for interior and renovation firms",
    description,
  },
  // No site-wide robots tag: pages are indexable by default, and pages that must not be
  // indexed (admin, 404) set noindex themselves without a conflicting tag.
  creator: siteName,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
        {/* The booking calendar starts loading behind the intro */}
        <link rel="preconnect" href="https://assets.calendly.com" />
        <link rel="preconnect" href="https://calendly.com" />
        {/* Before the page content, so the intro panel covers the page from the very first paint */}
        <PageTransition />
        <ScrollProgress />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
