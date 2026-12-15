import { goodFit, notFit } from "@/content/home";
import { Check, Container, Cross, H2, Reveal, Serif, sunkenBand, Stagger } from "@/components/site/ui";

export function Fit() {
  return (
    <section className="pb-16 md:pb-24">
      <Container className="flex flex-col gap-10">
        <Reveal>
        <H2>
          We&apos;re <Serif>not</Serif> for every firm
        </H2>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-8 shadow-card transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-float">
            <h3 className="text-xl font-semibold">A good fit if you</h3>
            <ul className="flex flex-col gap-3 text-base leading-6 text-ink-muted">
              {goodFit.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-[3px] shrink-0 text-mint-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-canvas p-8">
            <h3 className="text-xl font-semibold">Not a fit if you</h3>
            <ul className="flex flex-col gap-3 text-base leading-6 text-ink-muted">
              {notFit.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Cross className="mt-[3px] shrink-0 text-ink-subtle" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Stagger>
      </Container>
    </section>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="py-20 md:py-28" style={sunkenBand()}>
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
        <H2>
          Questions <Serif>we</Serif> get asked
        </H2>
        </Reveal>
        <Stagger as="dl" className="flex flex-col">
          {faqs.map((item) => (
            <div key={item.q} className="flex flex-col gap-2 border-b border-line py-[22px] last:border-b-0">
              <dt className="text-[19px] font-semibold">{item.q}</dt>
              <dd className="text-base leading-[25px] text-ink-muted">{item.a}</dd>
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
