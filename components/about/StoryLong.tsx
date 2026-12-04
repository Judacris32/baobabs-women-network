import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import BrandOrbit from "@/components/ui/BrandOrbit";
import { Reveal } from "@/components/ui/Reveal";
import { site, story } from "@/content/site";

export default function StoryLong() {
  return (
    <Section tone="page" dots>
      <Container>
        <SectionHeading label="How it started" title="A simple idea that" accent="kept growing." intro={story.intro} />
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <figure>
              <BrandOrbit />
              <figcaption className="mx-auto -mt-10 w-[88%] rounded-2xl border border-line bg-card px-6 py-5 text-center shadow-lift">
                <p className="font-display text-lg italic leading-snug text-heading sm:text-xl">&ldquo;{story.quote}&rdquo;</p>
              </figcaption>
            </figure>
          </Reveal>
          <div>
            {story.body.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "font-display text-2xl leading-snug text-heading sm:text-[1.75rem]" : "mt-5 text-lg leading-relaxed text-muted"}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <dl className="mt-10 grid grid-cols-3 gap-3">
                {[
                  { k: "Founded", v: site.founded, cls: "bg-gold text-plum-ink", kc: "text-plum-ink/75" },
                  { k: "Based in", v: site.city, cls: "bg-plum text-white dark:bg-grape", kc: "text-blush" },
                  { k: "Reaching", v: "Nigeria and beyond", cls: "bg-card text-heading border border-line", kc: "text-accent-strong" },
                ].map((x) => (
                  <div key={x.k} className={`rounded-2xl p-4 shadow-soft ${x.cls}`}>
                    <dt className={`text-xs font-bold uppercase tracking-[0.16em] ${x.kc}`}>{x.k}</dt>
                    <dd className="font-display mt-1.5 text-lg leading-tight">{x.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
