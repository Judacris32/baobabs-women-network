import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MentorCard from "@/components/mentors/MentorCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { digitalFutures } from "@/content/site";

/** Cohort 04 mentors, shown only through their name card images. */
export default function CohortMentors() {
  const withCards = digitalFutures.mentors.filter((m) => m.image);
  return (
    <Section tone="lilac">
      <Container>
        <SectionHeading
          label="Cohort 04 mentors"
          title="Learning straight from"
          accent="the experts."
          intro="Digital Futures mentees were guided by women working in finance, project management and software engineering."
        />
        <Stagger className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2" gap={0.12}>
          {withCards.map((m) => (
            <StaggerItem key={m.image}>
              <MentorCard image={m.image as string} name={m.name} title={m.role} sizes="(min-width: 640px) 320px, 90vw" />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/mentors">See all our mentors</Button>
        </Reveal>
      </Container>
    </Section>
  );
}
