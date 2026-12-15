import type { PricingContent } from "@/lib/pricing";
import { Badge, Button, Check, Container, H2, Lead, Reveal, Serif, SerifText, sunkenBand, Stagger } from "@/components/site/ui";

export function Pricing({ content }: { content: PricingContent }) {
  const { plans, addOns } = content;
  return (
    <section id="pricing" className="pt-4 pb-20 md:pt-6 md:pb-28" style={sunkenBand({ fadeIn: false, fadeOut: true })}>
      <Container className="flex flex-col gap-12">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <H2>
            <SerifText text={content.heading} />
          </H2>
          <Lead className="text-center">{content.intro}</Lead>
        </Reveal>

        <Stagger className="mx-auto grid w-full max-w-[960px] gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col gap-6 rounded-3xl border bg-surface p-8 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 md:p-10 ${
                plan.featured ? "border-ink shadow-glow" : "border-line shadow-card"
              }`}
            >
              <div className="flex flex-col gap-2">
                <h3 className="flex items-center gap-2.5 text-[26px] font-semibold tracking-[-0.02em]">
                  {plan.name}
                  {plan.featured && <Badge tone="solid">Most popular</Badge>}
                </h3>
                <p className="text-[15px] leading-[23px] text-ink-muted">{plan.blurb}</p>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-[52px] leading-[52px] font-medium tracking-[-0.04em]">{plan.price}</span>
                <span className="text-[15px] text-ink-subtle">CAD/month</span>
              </p>
              <Button variant={plan.featured ? "dark" : "ghost"}>Book a call</Button>
              <ul className="flex flex-col gap-3 border-t border-line pt-6 text-[15px] leading-[22px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check className="mt-0.5 shrink-0 text-mint-ink" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Stagger>

        <Stagger className="mx-auto grid w-full max-w-[960px] gap-4 md:grid-cols-2">
          {addOns.map((addOn) => (
            <div
              key={addOn.name}
              className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-6 py-[22px] shadow-card"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[17px] font-semibold">{addOn.name}</span>
                <span className="text-sm text-ink-subtle">{addOn.note}</span>
              </div>
              <span className="text-[22px] font-medium tracking-[-0.02em] whitespace-nowrap">{addOn.price}</span>
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function Comparison({ comparison }: { comparison: PricingContent["comparison"] }) {
  return (
    <section className="py-16 md:py-24">
      <Container className="flex flex-col gap-10">
        <Reveal>
        <H2 className="max-w-[760px]">
          What you get compared to the <Serif>usual</Serif> options
        </H2>
        </Reveal>
        <Reveal delay={100}>
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[860px] border-collapse text-left text-[15px] leading-[22px]">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[26%] px-6 py-5">
                  <span className="sr-only">Compared on</span>
                </th>
                {comparison.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-6 py-5 font-semibold ${i === 0 ? "bg-ink text-canvas" : ""}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink-muted">
              {comparison.rows.map((row) => (
                <tr key={row.label} className="border-b border-line transition-colors duration-200 last:border-b-0 hover:bg-canvas">
                  <th scope="row" className="px-6 py-[18px] font-medium text-ink">
                    {row.label}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-6 py-[18px] ${i === 0 ? "bg-mint-soft font-medium text-ink" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
