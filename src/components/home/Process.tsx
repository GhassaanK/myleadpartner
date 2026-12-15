import { processSteps } from "@/content/home";
import { Container, H2, Reveal, Serif, Stagger } from "@/components/site/ui";

export function Process() {
  return (
    <section className="py-12 md:py-16">
      <Container className="flex flex-col gap-8">
        <Reveal>
        <H2 className="max-w-[760px]">
          Live in three weeks. <Serif>Reviewed</Serif> every month.
        </H2>
        </Reveal>
        <Stagger as="ol" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.map((step, i) => (
            <div
              key={step.title}
              className={`flex flex-col gap-2 border-t-2 pt-4 ${i === processSteps.length - 1 ? "border-mint" : "border-ink"}`}
            >
              <span className="text-sm font-semibold text-mint-ink">{step.when}</span>
              <h3 className="text-[21px] font-semibold">{step.title}</h3>
              <p className="text-[15px] leading-6 text-ink-muted">{step.body}</p>
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
