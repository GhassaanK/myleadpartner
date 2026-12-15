"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "./ui";

/**
 * Corner booking card (Blask-style). Slides in after the hero and tucks away whenever
 * an element marked data-hide-floating-cta (final CTA, footer) is on screen.
 */
export function FloatingCta() {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-floating-cta]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !blocked;

  return (
    <aside
      aria-label="Book an intro call"
      inert={!show}
      className={`fixed inset-x-3 bottom-3 z-40 flex justify-center transition-[translate,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-auto sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="flex w-full items-center gap-3 rounded-full bg-inverse/90 p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_16px_40px_rgba(11,23,18,0.35)] backdrop-blur-xl sm:w-auto sm:gap-4">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-inverse-raised ring-1 ring-white/10">
          <Image src="/mlp-mark.png" alt="" width={317} height={198} className="h-auto w-[22px]" />
          <span aria-hidden="true" className="absolute -right-0.5 -bottom-0.5 flex size-3.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
            <span className="relative size-3.5 rounded-full bg-mint ring-2 ring-inverse" />
          </span>
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[15px] leading-5 font-semibold text-on-inverse">
            <span className="sm:hidden">Free intro call</span>
            <span className="hidden sm:inline">Free 30-minute intro call</span>
          </span>
          <span className="hidden truncate text-[13px] leading-[18px] text-on-inverse-muted sm:block">
            Talk directly with the founders
          </span>
        </div>
        <Button size="sm" variant="mint" pill arrow className="shrink-0">
          Book now
        </Button>
      </div>
    </aside>
  );
}
