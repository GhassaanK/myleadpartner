"use client";

import { useEffect, useState } from "react";

/** The phrases that cycle in the headline: italic serif word, then the rest. */
const phrases: [string, string][] = [
  ["booked", "consultations"],
  ["qualified", "site visits"],
  ["signed", "projects"],
];

const HOLD = 2800; // how long each phrase stays
const OUT = 420; // how long the old phrase takes to leave

/**
 * "More ___ for interior design and renovation firms." The middle phrase flips letter by letter.
 * Every phrase sits in the same grid cell, so the headline keeps the size of the longest one and
 * nothing around it jumps. Screen readers and search engines get the plain sentence once.
 * Visitors who ask for reduced motion see the first phrase only.
 */
export function RotatingHeadline() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let outTimer = 0;
    const interval = window.setInterval(() => {
      setStarted(true);
      setActive((current) => {
        setLeaving(current);
        window.clearTimeout(outTimer);
        outTimer = window.setTimeout(() => setLeaving(null), OUT + 200);
        return (current + 1) % phrases.length;
      });
    }, HOLD);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(outTimer);
    };
  }, []);

  const stateOf = (i: number) => (i === active ? (started ? "is-in" : "") : i === leaving ? "is-out" : "invisible");

  // Letters of one phrase part, each with its place in the stagger
  const letters = (text: string, offset: number) =>
    [...text].map((ch, k) => (
      <span key={k} className="flip-letter" style={{ ["--i" as string]: offset + k }}>
        {ch === " " ? "\u00a0" : ch}
      </span>
    ));

  return (
    <>
      <span className="sr-only">More booked consultations for interior design and renovation firms.</span>
      {/* Fixed lines: "More <word>" / "<noun>" / the rest. Each changing part is a grid cell holding
          every option, so the lines keep their size whichever phrase is showing. */}
      <span aria-hidden="true">
        <span className="block whitespace-nowrap">
          More{" "}
          <span className="inline-grid align-bottom font-serif font-normal italic tracking-[-0.01em]">
            {phrases.map(([serif], i) => (
              <span key={serif} className={`flip-phrase [grid-area:1/1] ${stateOf(i)}`}>
                {letters(serif, 0)}
              </span>
            ))}
          </span>
        </span>
        <span className="grid whitespace-nowrap">
          {phrases.map(([serif, rest], i) => (
            <span key={serif} className={`flip-phrase [grid-area:1/1] ${stateOf(i)}`}>
              {letters(rest, serif.length)}
            </span>
          ))}
        </span>
        <span className="block">for interior design and renovation firms.</span>
      </span>
    </>
  );
}
