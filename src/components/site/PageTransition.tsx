"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Two transitions:
 *
 * 1. First visit that lands on the homepage: the logo panel intro, modelled on dapper.agency.
 * 2. Every click between pages: a quiet crossfade (see run()).
 *
 * The intro: a dark panel already covers the page when the HTML arrives (introBootScript adds
 * html.pt-intro), the funnel mark builds in two parts, then the panel lifts off the top and the
 * page scales up from 92% (Dapper's initLoader and pageTransitionOut, about twice as quick).
 * It waits for the booking calendar too, up to 1.5 seconds, so the calendar is ready when it lifts.
 *
 * The crossfade runs for internal links to a different page. Same-page anchors, new tabs,
 * the admin, modified clicks and reduced motion all skip it.
 */


// Dapper's curves: CustomEase "cubic-default" plus GSAP's Expo.
const EASE = "cubic-bezier(0.625, 0.05, 0.01, 0.99)";
const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EXPO_IN_OUT = "cubic-bezier(0.87, 0, 0.13, 1)";

type LenisLike = { stop: () => void; start: () => void; resize: () => void; scrollTo: (t: number, o?: object) => void };
const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

/** The page content that shrinks behind the panel: main and footer, not the fixed header. */
function pageParts() {
  return Array.from(document.querySelectorAll<HTMLElement>("main, footer")).filter((el) => !el.closest("header"));
}

/** Scale around the middle of the screen, wherever the reader has scrolled to (Dapper's updateTransformOrigin). */
function centreOrigin(el: HTMLElement) {
  const top = el.getBoundingClientRect().top;
  el.style.transformOrigin = `50% ${window.innerHeight / 2 - top}px`;
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const arrived = useRef<((path: string) => void) | null>(null);

  // Tells a running transition that the new page has rendered.
  useEffect(() => {
    arrived.current?.(pathname);
  }, [pathname]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-page-transition]");
    if (!root) return;
    const screen = root.querySelector<HTMLElement>("[data-pt-screen]")!;
    const inner = root.querySelector<HTMLElement>("[data-pt-inner]")!;
    const back = root.querySelector<HTMLElement>("[data-pt-back]")!;
    const leafL = root.querySelector<SVGElement>("[data-pt-leaf-l]")!;
    const leafS = root.querySelector<SVGElement>("[data-pt-leaf-s]")!;
    const html = document.documentElement;

    /** Panel lifts off the top and the page underneath scales up from 90% (Dapper's pageTransitionOut). */
    async function lift() {
      const next = pageParts();
      next.forEach(centreOrigin);
      next.forEach((el) =>
        el.animate([{ transform: "scale(0.92)" }, { transform: "scale(1)" }], {
          duration: 800,
          delay: 60,
          easing: EXPO_IN_OUT,
          fill: "backwards",
        }),
      );
      screen.animate(
        [
          { transform: "translateY(0%)", borderRadius: "0em" },
          { transform: "translateY(-100%)", borderRadius: "4em" },
        ],
        { duration: 650, delay: 60, easing: EXPO_IN_OUT, fill: "forwards" },
      );
      // From wherever the dimming is now: 75% after a page leave, none on the first-load intro.
      back.animate([{ opacity: getComputedStyle(back).opacity }, { opacity: 0 }], {
        duration: 650,
        delay: 60,
        easing: EASE,
        fill: "both",
      });

      setTimeout(() => html.classList.remove("pt-hold"), 260);
      await wait(720);
      getLenis()?.start();

      root!.style.visibility = "hidden";
      screen.style.transform = "translateY(100%)";
      screen.style.borderRadius = "";
      [screen, inner, back, leafL, leafS].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
      next.forEach((el) => (el.style.transformOrigin = ""));
    }

    function buildMark(delayL: number, delayS: number) {
      leafL.animate(
        [
          { transform: "scale(0) rotate(15deg)" },
          { transform: "scale(1) rotate(0deg)" },
        ],
        { duration: 500, delay: delayL, easing: EXPO_OUT, fill: "both" },
      );
      leafS.animate(
        [
          { transform: "scale(0) rotate(90deg)" },
          { transform: "scale(1) rotate(0deg)" },
        ],
        { duration: 400, delay: delayS, easing: EXPO_OUT, fill: "both" },
      );
    }

    /** First load of the session: panel already covers the page, mark builds, then it lifts. */
    async function intro() {
      busy.current = true;
      // Hand the panel from the boot CSS to inline styles, so the animations can move it.
      root!.style.visibility = "visible";
      screen.style.transform = "translateY(0%)";
      screen.style.borderRadius = "0em";
      html.classList.remove("pt-intro");
      requestAnimationFrame(() => getLenis()?.stop());

      buildMark(50, 200);
      const calendar = document.querySelector("[data-calendly-embed]");
      const ready = new Promise<void>((resolve) => {
        const w = window as Window & { __mlpCalReady?: number };
        if (!calendar || w.__mlpCalReady) return resolve();
        window.addEventListener("mlp-calendly-ready", () => resolve(), { once: true });
        setTimeout(resolve, 1500);
      });
      await Promise.all([wait(380), ready]);
      await lift();
      busy.current = false;
    }

    /** Between pages: a quiet crossfade. The page fades and lifts away, the next one fades up into place. */
    async function run(url: URL) {
      busy.current = true;
      const from = window.location.pathname;
      getLenis()?.stop();
      // Kill any scroll still in motion (a phone's momentum after a flick, or smooth-scroll easing),
      // so it can't carry over and push the next page down. No scrollbar is shown, so nothing shifts.
      html.style.overflow = "hidden";

      // Leave
      const out = pageParts().map((el) =>
        el.animate(
          [
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0, transform: "translateY(-10px)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
        ),
      );
      await Promise.all(out.map((a) => a.finished.catch(() => {})));

      // Swap pages
      const landed = new Promise<void>((resolve) => {
        const done = () => {
          arrived.current = null;
          resolve();
        };
        arrived.current = (path) => path !== from && done();
        setTimeout(done, 7000);
      });
      router.push(url.pathname + url.search + url.hash, { scroll: false });
      await landed;
      await frames();

      // The new page has a different height: let smooth scrolling re-measure before jumping.
      // (Smooth scrolling may also have restarted with the new page, so look it up again.)
      const fresh = getLenis();
      fresh?.resize();
      const target = url.hash ? document.querySelector<HTMLElement>(url.hash) : null;
      const y = target ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88) : 0;
      window.scrollTo(0, y);
      fresh?.scrollTo(y, { immediate: true, force: true });
      html.style.overflow = "";
      // Hold the new page at its starting point while it settles (late images, fonts,
      // or leftover momentum can nudge it), unless the visitor starts scrolling themselves.
      const pin = (until: number) => {
        let userScrolled = false;
        const stop = () => (userScrolled = true);
        window.addEventListener("wheel", stop, { once: true, passive: true });
        window.addEventListener("touchstart", stop, { once: true, passive: true });
        window.addEventListener("keydown", stop, { once: true });
        const tick = () => {
          if (userScrolled || performance.now() > until) {
            window.removeEventListener("wheel", stop);
            window.removeEventListener("touchstart", stop);
            window.removeEventListener("keydown", stop);
            return;
          }
          if (Math.abs(window.scrollY - y) > 2) {
            window.scrollTo(0, y);
            getLenis()?.scrollTo(y, { immediate: true, force: true });
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      pin(performance.now() + 600);

      // Enter
      const enter = pageParts().map((el) =>
        el.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 480, easing: EXPO_OUT, fill: "backwards" },
        ),
      );
      fresh?.start();
      await Promise.all(enter.map((a) => a.finished.catch(() => {})));
      out.forEach((a) => a.cancel());
      busy.current = false;
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page: anchors scroll as usual
      if (/^\/(admin|api|studio)(\/|$)/.test(url.pathname) || /^\/(admin|api|studio)(\/|$)/.test(window.location.pathname)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (busy.current) return;
      void run(url);
    };

    (window as Window & { __mlpPT?: boolean }).__mlpPT = true;
    if (html.classList.contains("pt-intro")) void intro();

    // Capture phase, so this runs before Next's <Link> (which skips clicks that are already handled).
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div
      data-page-transition
      aria-hidden="true"
      style={{ visibility: "hidden" }}
      className="pointer-events-none fixed inset-0 z-[500] overflow-hidden"
    >
      <div data-pt-back className="absolute inset-0 bg-black opacity-0" />
      <div data-pt-screen className="absolute inset-0 isolate overflow-hidden bg-inverse" style={{ transform: "translateY(100%)" }}>
        <div data-pt-inner className="absolute inset-0 flex items-center justify-center">
          {/* Film grain, like Dapper's noise layer. Plain blending, so it looks the same whether the panel is moving or not. */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
          <svg viewBox="0 0 317 198" className="relative w-[88px] md:w-[112px]" fill="var(--color-mint)">
            <path data-pt-leaf-l d="M0 0H317L276 50H41Z" style={{ transformBox: "fill-box", transformOrigin: "center", transform: "scale(0)" }} />
            <path data-pt-leaf-s d="M56 68H262L159 198Z" style={{ transformBox: "fill-box", transformOrigin: "center", transform: "scale(0)" }} />
          </svg>
        </div>
      </div>
    </div>
  );
}
