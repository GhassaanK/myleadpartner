"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

/**
 * Google Analytics 4 and the Meta pixel. Each one only loads when its ID is set,
 * so nothing is tracked until you add these to .env.local and to Vercel:
 *   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
 *   NEXT_PUBLIC_META_PIXEL_ID=123456789012345
 *
 * A booked call is sent as "generate_lead" to Google and "Schedule" to Meta,
 * so both platforms can optimise ads for bookings.
 */
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

type Tracker = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

export function Analytics() {
  const pathname = usePathname();
  const firstView = useRef(true);

  // The pixel's own snippet records the first page view. Later in-app navigations are recorded here.
  // (Google Analytics records these itself.)
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    (window as Tracker).fbq?.("track", "PageView");
  }, [pathname]);

  // Calendly tells the page when someone books.
  useEffect(() => {
    if (!gaId && !pixelId) return;
    const onMessage = (e: MessageEvent) => {
      if (!e.origin.endsWith("calendly.com")) return;
      if ((e.data as { event?: string } | null)?.event !== "calendly.event_scheduled") return;
      const w = window as Tracker;
      w.gtag?.("event", "generate_lead", { method: "calendly" });
      w.fbq?.("track", "Schedule");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
