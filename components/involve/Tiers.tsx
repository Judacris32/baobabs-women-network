import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CardWave from "@/components/ui/CardWave";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { partnershipTiers, site } from "@/content/site";

export default function Tiers() {
  return (
    <Section tone="lilac" dots id="partnerships">
      <Container>
        <SectionHeading
          label="Partnership options"
          title="Find the partnership that"
          accent="fits you."
          intro="Every partnership is shaped around what you want to achieve. These are the most common ways organisations and individuals work with us."
        />
        <Stagger className="mt-16 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4" gap={0.09}>
          {partnershipTiers.map((t) => {
            const f = t.featured;
            return (
              <StaggerItem key={t.title}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 pb-20 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${
                    f ? "bg-[linear-gradient(150deg,#6e1059_0%,#4a0b42_100%)] text-white lg:-mt-4 lg:pb-24" : "border border-line bg-card"
                  }`}
                >
                  {f && (
                    <span className="mb-5 inline-flex items-center gap-1.5 self-start rounded-full bg-gold px-3 py-1 text-xs font-bold text-plum-ink">
                      <Sparkles className="h-3.5 w-3.5" /> Biggest impact
                    </span>
                  )}
                  <h3 className={`font-display text-[1.5rem] font-semibold leading-tight ${f ? "text-white" : "text-heading"}`}>{t.title}</h3>
                  <span className="mt-3 block h-1.5 w-12 rounded-full bg-gold" aria-hidden="true" />
                  <p className={`mt-4 text-sm font-semibold ${f ? "text-gold" : "text-brand-ink"}`}>{t.who}</p>
                  <p className={`mt-2 leading-relaxed ${f ? "text-mist/90" : "text-body/85"}`}>{t.copy}</p>
                  <p className={`mt-6 text-xs font-bold uppercase tracking-[0.18em] ${f ? "text-mist/70" : "text-muted"}`}>What you get</p>
                  <ul className="mt-3 space-y-2.5">
                    {t.gives.map((g) => (
                      <li key={g} className={`flex items-start gap-2.5 text-[0.95rem] ${f ? "text-white" : "text-body"}`}>
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${f ? "bg-gold text-plum-ink" : "bg-brand text-on-brand"}`}>
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {g}
                      </li>
                    ))}
                  </ul>
                  <span className="block min-h-8 flex-1" aria-hidden="true" />
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Partnership: ${t.title}`)}`}
                    className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors duration-500 ${
                      f ? "bg-gold text-plum-ink hover:bg-white hover:text-plum" : "bg-tint text-heading hover:bg-brand hover:text-on-brand"
                    }`}
                  >
                    Talk to us <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <CardWave fill={f ? "#9c1670" : "var(--tint)"} />
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
