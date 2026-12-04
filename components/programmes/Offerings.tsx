import Link from "next/link";
import { ArrowUpRight, Award, Check, Clock, Cpu, Presentation, Rocket, Share2, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import DuoIcon from "@/components/ui/DuoIcon";
import CardWave from "@/components/ui/CardWave";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { programmes } from "@/content/site";

const icons: Record<string, { icon: LucideIcon; accent: number[] }> = {
  cohorts: { icon: Users, accent: [1, 2] },
  digital: { icon: Cpu, accent: [13] },
  masterclasses: { icon: Presentation, accent: [2] },
  leadership: { icon: Award, accent: [1] },
  founders: { icon: Rocket, accent: [0] },
  community: { icon: Share2, accent: [1] },
};

export default function Offerings() {
  return (
    <Section tone="soft" glow="none" id="programmes">
      <SectionDecor />
      <Container>
        <SectionHeading
          label="Choose your path"
          title="Programmes for every"
          accent="stage of your journey."
          intro="Whether you are still in school, starting your first job, changing careers or building a business, there is a place for you to begin."
        />
        <Stagger className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {programmes.map((p, i) => {
            const ic = icons[p.key];
            const featured = i === 0;
            return (
              <StaggerItem key={p.key}>
                <article
                  id={p.key === "digital" ? undefined : p.key}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-8 pb-20 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${
                    featured ? "bg-[linear-gradient(150deg,#6e1059_0%,#4a0b42_100%)] text-white" : "border border-line bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 ${
                        featured ? "bg-white/15" : "bg-tint"
                      }`}
                    >
                      <DuoIcon icon={ic.icon} accent={ic.accent} base={featured ? "text-white" : undefined} />
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] ${
                        featured ? "bg-gold text-plum-ink" : "bg-tint text-heading"
                      }`}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <h3 className={`font-display mt-6 text-[1.6rem] font-semibold leading-tight ${featured ? "text-white" : "text-heading"}`}>{p.title}</h3>
                  <span className="mt-3 block h-1.5 w-12 rounded-full bg-gold transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                  <p className={`mt-4 text-sm font-semibold ${featured ? "text-gold" : "text-brand-ink"}`}>{p.who}</p>
                  <p className={`mt-3 leading-relaxed ${featured ? "text-mist/90" : "text-body/85"}`}>{p.copy}</p>
                  <ul className="mt-5 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className={`flex items-start gap-2.5 text-[0.95rem] ${featured ? "text-white" : "text-body"}`}>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            featured ? "bg-gold text-plum-ink" : "bg-brand text-on-brand"
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-auto flex items-center justify-between gap-3 border-t pt-5 ${featured ? "border-white/15" : "border-line"}`} style={{ marginTop: "1.75rem" }}>
                    <span className={`flex items-center gap-1.5 text-xs font-semibold ${featured ? "text-mist/80" : "text-muted"}`}>
                      <Clock className="h-3.5 w-3.5" /> {p.format}
                    </span>
                    <Link
                      href={p.key === "digital" ? "#digital-futures" : "/join"}
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors ${featured ? "text-gold hover:text-white" : "text-brand-ink hover:text-heading"}`}
                    >
                      {p.key === "digital" ? "Learn more" : "Apply"}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                    </Link>
                  </div>
                  <CardWave fill={featured ? "#9c1670" : "var(--tint)"} />
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
