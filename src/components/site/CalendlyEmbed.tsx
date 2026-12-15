"use client";

import { useEffect, useRef, useState } from "react";
import { calendlyUrl } from "@/lib/site";

type CalendlyWindow = Window & {
  Calendly?: { initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void };
};

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

// Calendly styling: page colours, black buttons to match the site, no cookie banner.
const embedUrl = `${calendlyUrl}?hide_gdpr_banner=1&background_color=ffffff&text_color=0b1712&primary_color=0b1712`;

function loadScript(): Promise<void> {
  const w = window as CalendlyWindow;
  if (w.Calendly) return Promise.resolve();
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
  if (existing) return new Promise((res) => existing.addEventListener("load", () => res(), { once: true }));
  return new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => res();
    s.onerror = () => rej();
    document.body.appendChild(s);
  });
}

/**
 * Inline Calendly calendar. Starts loading as soon as the page opens (behind the intro screen)
 * and fires "mlp-calendly-ready" once the calendar has rendered, which the intro waits for.
 */
export function CalendlyEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const announce = () => window.dispatchEvent(new Event("mlp-calendly-ready"));

    // Calendly posts messages from its iframe once the event page has rendered.
    const onMessage = (e: MessageEvent) => {
      if (!e.origin.includes("calendly.com")) return;
      const name = (e.data as { event?: string } | null)?.event ?? "";
      if (name === "calendly.event_type_viewed" || name === "calendly.page_height") {
        setState("ready");
        announce();
      }
    };
    window.addEventListener("message", onMessage);

    loadScript()
      .then(() => {
        if (cancelled) return;
        (window as CalendlyWindow).Calendly?.initInlineWidget({ url: embedUrl, parentElement: el });
        // Fallback if Calendly's message never arrives: treat the iframe's own load as ready.
        el.querySelector("iframe")?.addEventListener("load", () => {
          setState("ready");
          announce();
        });
      })
      .catch(() => {
        setState("failed");
        announce();
      });

    return () => {
      cancelled = true;
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-hero">
      <div ref={ref} data-calendly-embed="" className="h-[700px] w-full min-w-[320px]" />
      {state !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-sm text-ink-subtle">
          {state === "failed" ? (
            <>
              <span>The calendar didn&apos;t load.</span>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-mint-ink underline">
                Open it on Calendly instead
              </a>
            </>
          ) : (
            <span className="animate-pulse">Loading available times</span>
          )}
        </div>
      )}
    </div>
  );
}
