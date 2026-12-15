import type { ReactNode } from "react";
import { contourPaths } from "@/lib/contours";
import { Check, Container, IconTile, type IconName, Reveal, Serif } from "@/components/site/ui";

type Row = {
  icon: IconName;
  channel: string;
  /** Today: the problem */
  issue: string;
  status: string;
  severe?: boolean;
  /** With us: the same channel, run properly */
  fixed: string;
  fixedStatus: string;
  /** Desktop-only tilt and offset. Full class strings so Tailwind picks them up. */
  scatter: string;
};

const scattered: Row[] = [
  {
    icon: "search",
    channel: "Google search",
    issue: "Competitors show up first for your own services",
    status: "Not showing",
    fixed: "Search ads for the work you want, in the areas you serve",
    fixedStatus: "Top of page",
    scatter: "lg:-rotate-2 lg:-translate-x-4",
  },
  {
    icon: "pin",
    channel: "Google profile",
    issue: "No new photos in a year",
    status: "Out of date",
    fixed: "Fresh photos, weekly posts, every review answered",
    fixedStatus: "Up to date",
    scatter: "lg:rotate-[1.5deg] lg:translate-x-6",
  },
  {
    icon: "send",
    channel: "Meta ads",
    issue: "A freelancer ran them once, reported clicks",
    status: "Paused",
    fixed: "Managed weekly, judged on booked consultations",
    fixedStatus: "Live",
    scatter: "lg:-rotate-1 lg:translate-x-1.5",
  },
  {
    icon: "browser",
    channel: "Website",
    issue: "Built by a friend, nobody has the login",
    status: "No access",
    severe: true,
    fixed: "A fast portfolio site in your name, built to book calls",
    fixedStatus: "Yours",
    scatter: "lg:rotate-[2.5deg] lg:-translate-x-5",
  },
  {
    icon: "inbox",
    channel: "Enquiries",
    issue: "Price requests for kitchens nobody has measured",
    status: "Low intent",
    fixed: "Qualified site visits booked into your calendar",
    fixedStatus: "Booked",
    scatter: "lg:-rotate-[1.5deg] lg:translate-x-4",
  },
];

const contours = contourPaths();

function Texture() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Dark ground, kept off the very edges so no dark sliver shows on half-pixel boundaries */}
      <div className="absolute inset-x-0 top-[6px] bottom-[6px] bg-inverse" />
      {/* Contour lines */}
      <svg
        data-parallax="0.12"
        className="absolute inset-x-0 -top-[12%] h-[124%] w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {contours.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#ffffff"
            strokeOpacity={i % 4 === 0 ? 0.14 : 0.06}
            strokeWidth={i % 4 === 0 ? 1.2 : 1}
          />
        ))}
      </svg>
      {/* Mint glow behind the card */}
      <div className="absolute top-1/2 right-[-10%] h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-mint/20 blur-[140px] lg:right-[2%]" />
      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-mint-ink/30 blur-[120px]" />
      {/* Fine grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.07] mix-blend-overlay">
        <filter id="problem-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#problem-grain)" />
      </svg>
      {/* Blend in from the light section above and out into the light section below */}
      <div className="absolute inset-x-0 top-0 h-[262px] md:h-[342px]" style={{ background: easedFade("247,249,248", "to bottom") }} />
      <div className="absolute inset-x-0 bottom-0 h-[222px] md:h-[302px]" style={{ background: easedFade("238,243,240", "to top") }} />
    </div>
  );
}

/** Eased (scrim) gradient from a solid colour to transparent. Avoids the grey band of a linear fade. */
function easedFade(rgb: string, direction: "to bottom" | "to top") {
  const alphas = [1, 0.987, 0.951, 0.896, 0.825, 0.741, 0.648, 0.55, 0.45, 0.352, 0.259, 0.175, 0.104, 0.049, 0.013, 0];
  const stops = alphas.map((a, i) => `rgba(${rgb},${a}) ${((i / (alphas.length - 1)) * 100).toFixed(1)}%`);
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

/** Crossfades between the "today" and "with us" content when the card is hovered or tapped. */
function Swap({ before, after, className = "" }: { before: ReactNode; after: ReactNode; className?: string }) {
  return (
    <span className={`grid ${className}`}>
      <span className="col-start-1 row-start-1 transition-opacity duration-300 ease-out group-hover:opacity-0 group-focus:opacity-0">
        {before}
      </span>
      <span className="col-start-1 row-start-1 opacity-0 transition-opacity delay-75 duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100">
        {after}
      </span>
    </span>
  );
}

export function Problem() {
  return (
    <section
      className="relative isolate overflow-hidden pt-[200px] pb-[180px] text-on-inverse md:pt-[300px] md:pb-[260px]"
      style={{ background: "linear-gradient(to bottom, var(--color-canvas) 50%, var(--color-sunken) 50%)" }}
    >
      <Texture />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="flex flex-col gap-7">
          <h2 className="text-[36px] leading-[40px] font-medium tracking-[-0.035em] text-balance md:text-[56px] md:leading-[60px]">
            Your work is excellent. Your marketing is <Serif className="text-mint-light">scattered</Serif> across five
            places.
          </h2>
          <p className="max-w-[480px] text-lg leading-[29px] text-on-inverse-muted">
            None of it is connected, so none of it builds on itself. Every channel is someone&apos;s side job, and
            nobody is accountable for the result.
          </p>
          <div className="flex max-w-[480px] gap-3.5 rounded-2xl border border-mint/20 bg-inverse-raised p-5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-mint text-ink">
              <Check size={16} />
            </span>
            <p className="text-[17px] leading-[26px] font-medium text-on-inverse">
              We replace all of that with one team that owns every channel, measured on one thing: consultations
              booked with people who can afford your work.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div
            tabIndex={0}
            aria-label="Your marketing today compared with your marketing run by one team"
            className="group relative rounded-3xl border border-white/[0.08] bg-[#16241d] p-3 shadow-[0_40px_80px_rgba(0,0,0,0.45)] outline-none sm:p-4"
          >
            <div className="flex items-center justify-between gap-4 px-3 pt-2 pb-4 sm:px-4">
              <Swap
                className="text-[15px] font-semibold"
                before="Your marketing today"
                after="Your marketing with us"
              />
              <Swap
                className="justify-items-end text-[13px]"
                before={<span className="text-on-inverse-muted">5 channels, 0 owners</span>}
                after={<span className="text-mint-light">5 channels, 1 team</span>}
              />
            </div>
            <ul className="flex flex-col gap-2">
              {scattered.map((row) => (
                <li
                  key={row.channel}
                  className={`flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-inverse-raised px-3 py-3 sm:px-4 ${row.scatter} motion-safe:transition-[translate,rotate,border-color] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:rotate-0 group-hover:border-mint/25 group-focus:translate-x-0 group-focus:rotate-0 group-focus:border-mint/25`}
                >
                  <Swap
                    before={<IconTile name={row.icon} tone="dark" />}
                    after={<IconTile name={row.icon} tone="mint-dark" />}
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{row.channel}</span>
                    <Swap
                      className="text-sm leading-5"
                      before={<span className="text-on-inverse-muted">{row.issue}</span>}
                      after={<span className="text-on-inverse">{row.fixed}</span>}
                    />
                  </div>
                  <Swap
                    className="hidden shrink-0 justify-items-end sm:grid"
                    before={
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[13px] leading-none font-semibold whitespace-nowrap ${
                          row.severe ? "bg-[#ff7a7a]/15 text-[#ff9a9a]" : "bg-[#f0b54a]/15 text-[#f0b54a]"
                        }`}
                      >
                        {row.status}
                      </span>
                    }
                    after={
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/15 px-2.5 py-1 text-[13px] leading-none font-semibold whitespace-nowrap text-mint-light">
                        <Check size={12} />
                        {row.fixedStatus}
                      </span>
                    }
                  />
                </li>
              ))}
            </ul>
            <Swap
              className="px-3 pt-4 pb-1 text-center text-[13px]"
              before={<span className="text-on-inverse-muted">Hover or tap to see it run by one team</span>}
              after={<span className="text-mint-light">Same five channels, one team accountable for all of them</span>}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
