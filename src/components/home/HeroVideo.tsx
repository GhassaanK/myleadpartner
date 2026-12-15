"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The intro film in the hero. Plays muted on a loop, pauses when scrolled out of view,
 * and has a small button to turn the music on. Visitors who ask for reduced motion get
 * the still frame with play controls instead.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);
    if (reduce) return;

    // Only play while on screen, to save battery and data.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        // 4:5 cut on phones, 16:9 from tablets up. The still frame is a background per size,
        // since a poster attribute can't change with screen width.
        className="block aspect-[4/5] w-full bg-[url(/videos/mlp-intro-4x5-poster.webp)] bg-cover bg-center object-cover md:aspect-video md:bg-[url(/videos/mlp-intro-poster.webp)]"
        muted
        loop
        playsInline
        preload="auto"
        controls={reduced}
        aria-label="My Lead Partner in 20 seconds: from scattered marketing to booked consultations"
      >
        <source src="/videos/mlp-intro-4x5.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/mlp-intro.mp4" type="video/mp4" />
      </video>
      {!reduced && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!muted}
          className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-card backdrop-blur transition-colors hover:bg-surface md:right-5 md:bottom-5 md:size-11"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            {muted ? <path d="M22 9l-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
        </button>
      )}
    </div>
  );
}
