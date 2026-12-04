import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import MentorCard from "@/components/mentors/MentorCard";
import { mentors } from "@/content/site";

export default function MentorsPreview() {
  const loop = [...mentors, ...mentors];
  return (
    <Section tone="tint" id="mentors" glow="none">
      <Container>
        <SectionHeading
          label="Meet our mentors"
          title="Women who've"
          accent="been there."
          intro="Engineers, founders, investors, analysts and storytellers who have built real careers and want to show the next generation what is possible."
        />
      </Container>
      <Reveal className="mt-14">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="animate-marquee flex w-max gap-5 px-3" style={{ ["--marquee-duration" as string]: "70s" }}>
            {loop.map((m, i) => (
              <div key={i} className="w-60 shrink-0 sm:w-64" aria-hidden={i >= mentors.length ? true : undefined}>
                <MentorCard {...m} sizes="260px" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Container>
        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/mentors">
            Meet all our mentors
          </Button>
          <Button href="/mentors#become-a-mentor" variant="outline">
            Become a mentor
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
