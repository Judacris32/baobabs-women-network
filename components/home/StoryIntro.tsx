import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import BrandOrbit from "@/components/ui/BrandOrbit";
import { Reveal } from "@/components/ui/Reveal";
import { fields, story } from "@/content/site";

export default function StoryIntro() {
  return (
    <Section tone="lilac" id="about" dots glow="left">
      <Container className="relative">
        <SectionHeading label="Our story" title="Rooted in strength." accent="Reaching for tomorrow." intro={story.intro} />

        <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
            <BrandOrbit />
          </Reveal>

          <div>
            {story.body.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? "font-display text-2xl leading-snug text-heading sm:text-[1.7rem]"
                      : "mt-5 text-lg leading-relaxed text-muted"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="mt-9 text-sm font-bold uppercase tracking-[0.18em] text-accent-strong">Our mentors come from</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {fields.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-heading shadow-soft transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-on-brand"
                  >
                    {f}
                  </li>
                ))}
                <li className="px-2 py-2 text-sm font-semibold text-muted">and more</li>
              </ul>
            </Reveal>
            <Reveal delay={0.3} className="mt-10">
              <Button href="/about" variant="outline">
                Read our full story
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
