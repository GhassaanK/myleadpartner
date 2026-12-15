import Link from "next/link";
import { CountUp } from "./CountUp";
import type { CaseStudy } from "@/lib/case-studies";
import { ArrowRight } from "./ui";

/** Cover image or a branded placeholder. Plain <img> so Firebase and Vercel Blob URLs work without config. */
export function CaseCover({ study, className = "" }: { study: CaseStudy; className?: string }) {
  if (study.coverImagePath) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={study.coverImagePath}
        alt={`${study.client} project`}
        data-parallax-img
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }
  return (
    <div className={`absolute inset-0 flex h-full w-full items-center justify-center bg-placeholder text-sm text-ink-subtle ${className}`}>
      {study.client} cover image
    </div>
  );
}

/**
 * Blask-style case card: image on one side, story and two stats on the other. The whole card links.
 * reverse puts the image on the right (used for every second card).
 */
export function ResultCard({ study, reverse = false }: { study: CaseStudy; reverse?: boolean }) {
  const metrics = study.highlightMetrics.slice(0, 2);
  return (
    <Link
      href={`/results/${study.slug}`}
      className={`group grid rounded-3xl border border-line bg-surface p-2.5 shadow-card transition duration-300 hover:shadow-float lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:shadow-none ${
        reverse ? "lg:grid-cols-[1fr_1.5fr]" : "lg:grid-cols-[1.5fr_1fr]"
      }`}
    >
      <div
        className={`overflow-hidden lg:rounded-3xl lg:border lg:border-line lg:bg-surface lg:p-2.5 lg:shadow-card lg:transition lg:duration-300 lg:group-hover:shadow-float ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] lg:aspect-auto lg:h-full lg:min-h-[420px]">
          <CaseCover study={study} className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" />
        </div>
      </div>

      {/* Phones and tablets: one card (image on top). Desktop: two cards side by side. */}
      <div className="flex flex-col px-4.5 pt-6 pb-4.5 md:px-7 md:pt-8 md:pb-7 lg:rounded-3xl lg:border lg:border-line lg:bg-surface lg:p-9 lg:shadow-card lg:transition lg:duration-300 lg:group-hover:shadow-float">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="text-[22px] font-semibold tracking-[-0.02em]">{study.client}</span>
          <span className="flex flex-wrap gap-2">
            {study.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full bg-sunken px-3 py-1.5 text-[13px] font-medium text-ink-muted">
                {tag}
              </span>
            ))}
          </span>
        </div>
        <h2 className="mt-6 text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-balance md:text-[32px] md:leading-[38px]">
          {study.title}
        </h2>

        <div className="mt-auto pt-10">
          {metrics.length > 0 && (
            <dl className="grid grid-cols-2 border-t border-line">
              {metrics.map((m, i) => (
                <div key={m.label} className={`flex flex-col gap-1 pt-6 ${i === 1 ? "border-l border-line pl-6" : "pr-6"}`}>
                  <dd className="order-1 text-[40px] leading-[44px] font-medium tracking-[-0.04em] md:text-[48px] md:leading-[52px]">
                    <CountUp value={m.value} />
                  </dd>
                  <dt className="order-2 text-sm leading-5 text-ink-subtle">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-[16px] font-medium">Read case study</span>
            <span className="flex size-11 items-center justify-center rounded-full bg-ink text-canvas transition-[translate,background-color,color] duration-300 group-hover:translate-x-1 group-hover:bg-mint group-hover:text-ink">
              <ArrowRight />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
