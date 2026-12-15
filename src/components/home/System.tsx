import { systemParts } from "@/content/home";
import { Badge, Container, H2, IconTile, Lead, Reveal, Serif, sunkenBand, Stagger } from "@/components/site/ui";

export function System() {
  return (
    <section id="system" className="py-16 md:py-24" style={sunkenBand({ fadeIn: false, fadeOut: true })}>
      <Container className="flex flex-col gap-12">
        <Reveal className="flex max-w-[760px] flex-col gap-4">
          <H2>
            One system. Five parts. One <Serif>number</Serif> that matters.
          </H2>
          <Lead>Every part feeds the same outcome: qualified people booking a consultation with you.</Lead>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {systemParts.map((part) => (
            <article
              key={part.title}
              className="flex flex-col gap-3.5 rounded-2xl border border-line bg-surface p-7 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
            >
              <IconTile name={part.icon} />
              <h3 className="flex flex-wrap items-center gap-2 text-[21px] font-semibold tracking-[-0.015em]">
                {part.title}
                {part.tag && <Badge tone={part.tag.tone}>{part.tag.label}</Badge>}
              </h3>
              <p className="text-[15px] leading-6 text-ink-muted">{part.body}</p>
            </article>
          ))}
        </Stagger>

        <Reveal>
          <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7 shadow-card md:flex-row md:items-center md:gap-6">
            <IconTile name="calendar" />
            <div className="flex flex-col gap-1.5">
              <h3 className="flex flex-wrap items-center gap-2 text-[21px] font-semibold tracking-[-0.015em]">
                Appointment setting
                <Badge tone="mint">Growth</Badge>
              </h3>
              <p className="text-[15px] leading-6 text-ink-muted">
                Every lead from every channel lands with our team. We contact them quickly, ask your qualifying
                questions and book the site visit straight into your calendar, with reminders so they show up.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal className="flex flex-col items-center gap-3">
          <svg width="24" height="32" viewBox="0 0 24 32" fill="none" stroke="var(--color-mint-ink)" strokeWidth={2} aria-hidden="true">
            <path d="M12 0v28M5 21l7 7 7-7" />
          </svg>
          <div className="flex items-center gap-3.5 rounded-2xl bg-ink px-7 py-[18px] text-canvas shadow-glow">
            <span className="size-2.5 rounded-full bg-mint" aria-hidden="true" />
            <span className="text-[22px] font-medium tracking-[-0.02em]">Booked consultations</span>
          </div>
        </Reveal>

        <Reveal>
        <p className="mx-auto max-w-[720px] text-center text-[17px] leading-[27px] text-ink-muted">
          Each part makes the others work harder. Someone clicks your ad, checks your Google reviews and your
          website, then gets a call while they&apos;re still interested. If any one of those is weak, you&apos;ve
          paid for the click and lost the client.
        </p>
        </Reveal>
      </Container>
    </section>
  );
}
