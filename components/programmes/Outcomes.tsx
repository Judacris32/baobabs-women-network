import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Kicker from "@/components/ui/Kicker";
import Button from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { outcomes } from "@/content/site";

export default function Outcomes() {
  return (
    <Section tone="sun">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="text-center lg:sticky lg:top-32 lg:self-start lg:text-left">
            <Kicker>What you leave with</Kicker>
            <h2 className="font-display mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.02em] text-heading sm:text-5xl">
              Real skills, real people <span className="accent-marker">and a clearer path.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted lg:mx-0">
              When a programme ends, you walk away with real tools, real relationships and a clearer picture of the woman you are
              becoming.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start">
              <Button href="/join">Start your journey</Button>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2" gap={0.07}>
            {outcomes.map((o, i) => (
              <StaggerItem key={o.title}>
                <div
                  className={`group flex h-full gap-4 rounded-[1.5rem] p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift ${
                    i === 0 ? "bg-plum text-white dark:bg-grape" : "border border-line bg-card"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110 ${
                      i === 0 ? "bg-gold text-plum-ink" : "bg-tint text-brand-ink"
                    }`}
                  >
                    <Check className="h-5 w-5" strokeWidth={2.6} />
                  </span>
                  <div>
                    <h3 className={`font-display text-xl font-semibold ${i === 0 ? "text-white" : "text-heading"}`}>{o.title}</h3>
                    <p className={`mt-1.5 text-[0.95rem] leading-relaxed ${i === 0 ? "text-mist/85" : "text-muted"}`}>{o.copy}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
