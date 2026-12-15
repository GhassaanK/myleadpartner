"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import { ArrowRight, Button, Icon, Serif } from "./ui";

const navItems = [
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
];

// Same easing for every part, so the bar morphs into the pill as one movement.
const ease = "duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

// Thin underline that grows from the left on hover.
const underline =
  "relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100";

/** The Services panel: list of services on the left, a dark feature card on the right. */
function ServicesPanel({ open, fit, onNavigate }: { open: boolean; fit: boolean; onNavigate: () => void }) {
  return (
    <div
      className={`absolute top-full pt-3 transition-[opacity,scale,translate] ${
        fit ? "inset-x-0" : "left-1/2 w-[min(880px,calc(100vw-48px))] -translate-x-1/2"
      } duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.985] opacity-0"
      } origin-top`}
    >
      <div className="grid grid-cols-[1.4fr_1fr] gap-2 rounded-[22px] border border-line bg-surface p-2 shadow-[0_1px_2px_rgba(11,23,18,0.04),0_12px_24px_-6px_rgba(11,23,18,0.08),0_32px_64px_-12px_rgba(11,23,18,0.14)]">
        <div className="flex flex-col">
          <ul className="flex flex-col">
            {services.map((s, i) => (
              <li
                key={s.slug}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                className={`transition-[opacity,translate] duration-300 ease-out ${
                  open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                }`}
              >
                <Link
                  href={`/services/${s.slug}`}
                  onClick={onNavigate}
                  className="group/item flex items-center gap-3.5 rounded-[14px] px-3.5 py-3 transition-colors duration-200 hover:bg-sunken"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] border border-line bg-surface text-ink-muted shadow-card transition-colors duration-200 group-hover/item:border-mint/40 group-hover/item:text-mint-ink">
                    <Icon name={s.icon} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[15px] leading-5 font-semibold text-ink">{s.name}</span>
                    <span className="truncate text-[13px] leading-5 text-ink-subtle">{s.short}</span>
                  </span>
                  <ArrowRight className="shrink-0 -translate-x-1 text-ink-muted opacity-0 transition-[opacity,translate] duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            onClick={onNavigate}
            className="group/all mx-3.5 mt-1 mb-2 flex items-center gap-1.5 border-t border-line pt-3 text-[14px] font-medium text-ink-muted transition-colors hover:text-ink"
          >
            View all services
            <ArrowRight className="transition-transform duration-200 group-hover/all:translate-x-0.5" />
          </Link>
        </div>

        <Link
          href="/#pricing"
          onClick={onNavigate}
          className="group/feat relative flex flex-col overflow-hidden rounded-[16px] bg-inverse p-6 text-on-inverse"
        >
          <span
            aria-hidden="true"
            className="absolute -top-16 -right-16 size-56 rounded-full bg-mint/20 blur-3xl transition-transform duration-700 group-hover/feat:scale-125"
          />
          <span className="relative text-[22px] leading-[28px] font-medium tracking-[-0.02em]">
            Five parts, one <Serif className="text-mint-light">system</Serif>
          </span>
          <span className="relative mt-2 text-[14px] leading-[21px] text-on-inverse-muted">
            Meta and Google ads, your Google profile, your website and the booking, measured on visits booked.
          </span>
          <span className="relative mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4">
            <span className="flex flex-col">
              <span className="text-[12px] text-on-inverse-muted">Plans from</span>
              <span className="text-[20px] font-medium tracking-[-0.02em]">CAD $1,499/mo</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-mint-light">
              Compare plans
              <ArrowRight className="transition-transform duration-200 group-hover/feat:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}


/** Phone menu: a sheet that drops down under the bar, with services, links and the booking button. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const links = [
    { label: "Results", href: "/results" },
    { label: "Pricing", href: "/#pricing" },
    { label: "About", href: "/about" },
  ];
  const stagger = (i: number) => ({ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" });
  const item = `transition-[opacity,translate] duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`;

  return (
    <div className="md:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 -z-10 bg-inverse/25 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-3 top-[80px] max-h-[calc(100svh-96px)] origin-top overflow-y-auto overscroll-contain rounded-[24px] border border-line bg-surface p-2 shadow-[0_24px_48px_-12px_rgba(11,23,18,0.25)] transition-[opacity,translate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {services.map((s, i) => (
            <li key={s.slug} style={stagger(i)} className={item}>
              <Link
                href={`/services/${s.slug}`}
                onClick={onClose}
                className="flex items-center gap-3.5 rounded-[16px] px-3 py-3 transition-colors active:bg-sunken"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] border border-line bg-surface text-ink-muted shadow-card">
                  <Icon name={s.icon} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[15px] leading-5 font-semibold">{s.name}</span>
                  <span className="truncate text-[13px] leading-5 text-ink-subtle">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-3 my-1 border-t border-line" />
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li key={l.href} style={stagger(services.length + i)} className={item}>
              <Link
                href={l.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-[16px] px-3 py-3.5 text-[17px] font-medium transition-colors active:bg-sunken"
              >
                {l.label}
                <ArrowRight className="text-ink-subtle" />
              </Link>
            </li>
          ))}
        </ul>
        <div style={stagger(services.length + links.length)} className={`p-1 pt-2 ${item}`}>
          <Button arrow className="w-full" size="lg">
            Book a 30-minute call
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-width transparent bar at the top of the page. Once the visitor scrolls,
 * it narrows, drops down a little and becomes a floating light pill (Blask-style).
 *
 * overDark: the page opens on a dark full-bleed hero. The bar then starts in white
 * and sits on top of the hero instead of reserving its own space.
 */
export function SiteHeader({ overDark = false }: { overDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menuOpen]);

  // Phone menu: lock page scroll while open; close on Escape or when the screen widens.
  useEffect(() => {
    if (!mobileOpen) return;
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      lenis?.start();
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [mobileOpen]);

  const openMenu = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  }, []);
  const closeSoon = useCallback(() => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 160);
  }, []);

  const light = overDark && !scrolled && !menuOpen && !mobileOpen;
  const linkTone = light ? "text-white/75 hover:text-white" : "text-ink-muted hover:text-ink";

  return (
    <>
      {/* Holds the bar's space in the page, so nothing shifts while it changes shape */}
      {!overDark && <div aria-hidden="true" className="h-[72px]" />}
      <header className="fixed inset-x-0 top-0 z-50" data-scrolled={scrolled || undefined}>
        <div
          className={`mx-auto w-full transition-[max-width,padding] ${ease} ${
            scrolled
              ? "max-w-[880px] px-3 pt-3 md:px-8"
              : overDark
                ? "max-w-full px-5 pt-2 md:px-[60px] md:pt-3"
                : "max-w-[1200px] px-3 pt-0 md:px-8"
          }`}
        >
          <div
            ref={wrap}
            onMouseLeave={closeSoon}
            onMouseEnter={() => menuOpen && openMenu()}
            className={`relative flex items-center justify-between gap-3 rounded-full md:gap-6 backdrop-saturate-150 transition-[height,padding,background-color,box-shadow] ${ease} ${
              scrolled
                ? "h-14 bg-surface/80 pr-2 pl-5 shadow-[inset_0_0_0_1px_rgba(11,23,18,0.08),0_12px_32px_rgba(11,23,18,0.10)] backdrop-blur-xl"
                : "h-[72px] bg-transparent px-2 shadow-[inset_0_0_0_0_rgba(11,23,18,0),0_0_0_rgba(11,23,18,0)] md:px-0"
            }`}
          >
            <Link href="/" aria-label="My Lead Partner home" className="grid shrink-0 transition-opacity hover:opacity-80">
              <Image
                src="/mlp-logo-ink.png"
                alt="My Lead Partner"
                width={2165}
                height={317}
                sizes="200px"
                priority
                className={`col-start-1 row-start-1 w-auto transition-[height,opacity] ${ease} ${
                  scrolled ? "h-5 md:h-6" : "h-6 md:h-7"
                } ${light ? "opacity-0" : "opacity-100"}`}
              />
              {overDark && (
                <Image
                  src="/mlp-logo-white.png"
                  alt=""
                  width={2655}
                  height={389}
                  sizes="200px"
                  priority
                  className={`col-start-1 row-start-1 w-auto transition-[height,opacity] ${ease} ${
                    scrolled ? "h-5 md:h-6" : "h-6 md:h-7"
                  } ${light ? "opacity-100" : "opacity-0"}`}
                />
              )}
            </Link>

            <nav
              aria-label="Main"
              className={`hidden items-center text-[15px] font-medium transition-[gap] md:flex ${ease} ${
                scrolled ? "gap-6" : "gap-8"
              }`}
            >
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="true"
                onMouseEnter={openMenu}
                onClick={() => setMenuOpen((v) => !v)}
                className={`flex items-center gap-1 transition-colors duration-300 ${
                  menuOpen ? (light ? "text-white" : "text-ink") : linkTone
                }`}
              >
                Services
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMenuOpen(false)}
                  className={`${underline} transition-colors duration-300 ${linkTone}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button size="sm" pill variant={light ? "light" : "dark"} className="transition-colors duration-300">
                Book a call
              </Button>
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((v) => !v)}
                className={`relative flex size-[42px] items-center justify-center rounded-full border transition-colors duration-300 md:hidden ${
                  light ? "border-white/25 text-white" : "border-line bg-surface text-ink"
                }`}
              >
                <span
                  className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "-rotate-45" : "translate-y-[4px]"
                  }`}
                />
              </button>
            </div>

            <ServicesPanel open={menuOpen} fit={scrolled} onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </>
  );
}
