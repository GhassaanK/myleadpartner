"use client";

import { useEffect, useRef } from "react";

/**
 * Counts a stat up from zero the first time it scrolls into view.
 * Keeps any prefix and suffix ("$", "x", "%", "+") and the original formatting
 * (decimals, thousands commas). Shows the final value for reduced motion and without JS.
 */
export function CountUp({ value, duration = 1100 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, numberPart, suffix] = match;
    const target = parseFloat(numberPart.replace(/,/g, ""));
    const decimals = numberPart.includes(".") ? numberPart.split(".")[1].length : 0;
    const commas = numberPart.includes(",");
    const format = (n: number) => {
      const fixed = n.toFixed(decimals);
      const shown = commas ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: decimals }) : fixed;
      return `${prefix}${shown}${suffix}`;
    };

    // Written straight to the element: the number changes 60 times a second, no React render needed.
    el.textContent = format(0);
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = t < 1 ? format(target * eased) : value;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
