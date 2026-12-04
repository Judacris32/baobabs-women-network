import { Award, BookOpen, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { programmePillars } from "@/content/site";

const icons = [
  { icon: BookOpen, accent: [0] },
  { icon: Users, accent: [1, 2] },
  { icon: Award, accent: [1] },
];
const looks: CardLook[] = ["white", "plum", "pink"];

export default function Pillars() {
  return (
    <Section tone="page" dots>
      <Container>
        <SectionHeading
          label="Our approach"
          title="Every programme is built on"
          accent="three simple ideas."
          intro="Baobabs exists so that no young African woman has to figure out her career alone. Each programme helps you learn something new, meet the right people and grow into the leader you want to be."
        />
        <Stagger className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3" gap={0.12}>
          {programmePillars.map((p, i) => (
            <StaggerItem key={p.title}>
              <FeatureCard {...icons[i]} title={p.title} copy={p.copy} look={looks[i]} size="lg" />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
