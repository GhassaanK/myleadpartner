"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { startParallax } from "@/lib/parallax";

/**
 * Smooth scrolling (Lenis), scroll parallax, and fade-up reveals for every element marked
 * data-reveal. All of it switches off when the visitor prefers reduced motion.
 *
 * This component stays mounted when moving between pages, so reveals also pick up
 * elements that appear later (new pages, streamed sections).
 */
export function PageMotion() {
  // Fade-up reveals
  useEffect(() => {
    (window as Window & { __mlpMotion?: boolean }).__mlpMotion = true;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    watch();

    let pending = 0;
    const mo = new MutationObserver(() => {
      clearTimeout(pending);
      pending = window.setTimeout(watch, 30);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(pending);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  // Smooth scrolling and parallax
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -88 },
    });
    // Exposed so overlays (the mobile menu, page transitions) can pause smooth scrolling.
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    const stopParallax = startParallax();

    return () => {
      stopParallax();
      lenis.destroy();
      (window as Window & { __lenis?: Lenis }).__lenis = undefined;
    };
  }, []);

  return null;
}
