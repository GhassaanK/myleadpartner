/**
 * Scroll parallax, driven by the page's own scroll position (works with Lenis smooth scrolling).
 *
 *   data-parallax="0.1"   the element drifts at its own pace. Positive lags behind the page
 *                         (feels further away), negative runs ahead (feels closer).
 *                         Uses `transform`, so it never fights the fade-up reveals (`translate`).
 *   data-parallax-max     optional cap in px for how far it may drift.
 *   data-parallax-img     a photo slides slowly inside its frame. Put it on the <img>, or on a
 *                         wrapper and its <img> moves. The photo is drawn 16% taller (globals.css)
 *                         so its edges never show.
 *
 * Halved on phones, off for reduced motion.
 */
export function startParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let items: HTMLElement[] = [];
  let images: HTMLImageElement[] = [];
  let frame = 0;

  const collect = () => {
    items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    images = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax-img]")).flatMap((el) =>
      el instanceof HTMLImageElement ? [el] : Array.from(el.querySelectorAll<HTMLImageElement>(":scope > img")),
    );
  };

  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    const mid = vh / 2;
    const strength = window.innerWidth < 768 ? 0.5 : 1;

    for (const el of items) {
      const speed = parseFloat(el.dataset.parallax || "0") * strength;
      // Measure where the element sits without its current parallax offset.
      const current = parseFloat(el.dataset.parallaxY || "0");
      const r = el.getBoundingClientRect();
      if (r.bottom - current < -vh || r.top - current > vh * 2) continue;
      const delta = r.top - current + r.height / 2 - mid;
      // Capped so nothing drifts far enough to show an edge or hit its frame:
      // data-parallax-max in px, otherwise 9% of the element's height (at least 24px).
      const max = parseFloat(el.dataset.parallaxMax || "") || Math.max(24, r.height * 0.09);
      const y = Math.round(Math.max(-max, Math.min(max, -delta * speed)) * 10) / 10;
      el.dataset.parallaxY = String(y);
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    for (const img of images) {
      const frameEl = img.parentElement;
      if (!frameEl) continue;
      const r = frameEl.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) continue;
      // -1 when the frame is at the bottom of the screen, +1 at the top.
      const p = Math.max(-1, Math.min(1, (mid - (r.top + r.height / 2)) / (mid + r.height / 2)));
      img.style.translate = `0 ${(p * 6 * strength).toFixed(2)}%`;
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  // New elements arrive on page changes and as sections stream in.
  let pending = 0;
  const mo = new MutationObserver(() => {
    clearTimeout(pending);
    pending = window.setTimeout(() => {
      collect();
      schedule();
    }, 50);
  });
  mo.observe(document.body, { childList: true, subtree: true });

  collect();
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(pending);
    mo.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
