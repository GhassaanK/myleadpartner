"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Replaces the browser scrollbar (hidden in globals.css) with a thin line on the right edge
 * that fills as you scroll, the same as ghassaan.digital. "Difference" blending shows it dark
 * on light sections and light on dark ones. Because the real scrollbar takes no space, the page
 * never shifts sideways when scrolling is locked or a page is too short to scroll.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  // The editor (/studio) and admin scroll inside their own panels.
  const hidden = /^\/(studio|admin)(\/|$)/.test(usePathname() ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty("--scroll-progress", String(progress));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Page height changes as images and sections load, and on page changes.
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, []);

  if (hidden) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 z-[100] h-dvh w-[3px] origin-top bg-white mix-blend-difference will-change-transform"
      style={{ transform: "scaleY(var(--scroll-progress, 0))" }}
    />
  );
}
