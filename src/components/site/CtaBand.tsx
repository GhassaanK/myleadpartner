import type { ReactNode } from "react";
import { Button, Container, Lead, Reveal, Serif, easedStops, palette } from "./ui";

// The page colour melts into the dark footer below this section.
const blendIntoFooter = {
  background: `linear-gradient(to bottom, rgb(${palette.canvas.join(",")}) 0%, ${easedStops(
    palette.canvas,
    palette.inverse,
    "100% - 260px",
    260,
  )})`,
};

/** Closing call to action for inner pages. Sends visitors to the calendar on the homepage. */
export function CtaBand({
  title = (
    <>
      Find out what we&apos;d <Serif>fix</Serif> first
    </>
  ),
  body = "Book a 30-minute call. We'll look at your Google profile, your social channels and any ads you're running, then tell you the first three things we'd change.",
}: {
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section data-hide-floating-cta="" className="pt-24 pb-[300px] md:pt-32 md:pb-[340px]" style={blendIntoFooter}>
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 className="max-w-[860px] text-[40px] leading-[44px] font-medium tracking-[-0.038em] text-balance md:text-[60px] md:leading-[64px]">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <Lead className="text-center">{body}</Lead>
        </Reveal>
        <Reveal delay={200}>
          <Button size="lg" arrow>
            Book a 30-minute call
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
