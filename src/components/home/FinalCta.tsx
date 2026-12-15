import { CalendlyEmbed } from "@/components/site/CalendlyEmbed";
import { Check, Container, Lead, Reveal, Serif, easedStops, palette } from "@/components/site/ui";
import { calendlyUrl, contactEmail } from "@/lib/site";

const promises = ["Free 30-minute call", "No obligation", "Recommendations for your firm"];

// The page colour melts into the dark footer below this section.
const blendIntoFooter = {
  background: `linear-gradient(to bottom, rgb(${palette.canvas.join(",")}) 0%, ${easedStops(
    palette.canvas,
    palette.inverse,
    "100% - 260px",
    260,
  )})`,
};

export function FinalCta() {
  return (
    <section
      id="book"
      data-hide-floating-cta=""
      className="pt-24 pb-[300px] md:pt-32 md:pb-[340px]"
      style={blendIntoFooter}
    >
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 className="max-w-[860px] text-[44px] leading-[46px] font-medium tracking-[-0.038em] text-balance md:text-[68px] md:leading-[70px]">
            Find out what we&apos;d <Serif>fix</Serif> first
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <Lead className="text-center">
            Book a 30-minute call. We&apos;ll look at your Google profile, your website and any ads you&apos;re
            running, then tell you the first three things we&apos;d change. If we&apos;re not the right fit,
            we&apos;ll tell you that too.
          </Lead>
        </Reveal>
        <Reveal delay={150}>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-medium text-ink">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="text-mint-ink" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={200} className="mt-6 w-full max-w-[1000px]">
          <CalendlyEmbed />
        </Reveal>
        <p className="text-[15px] text-ink-muted">
          Calendar not loading?{" "}
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-mint-ink underline-offset-4 hover:underline">
            Book here
          </a>{" "}
          or email{" "}
          <a href={`mailto:${contactEmail}`} className="font-medium text-mint-ink underline-offset-4 hover:underline">
            {contactEmail}
          </a>
        </p>
      </Container>
    </section>
  );
}
