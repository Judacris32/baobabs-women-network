import { HeartHandshake, Lightbulb, Target, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { approach } from "@/content/site";

const icons = [
  { icon: Users, accent: [1, 2] },
  { icon: Lightbulb, accent: [1, 2] },
  { icon: Target, accent: [2] },
  { icon: HeartHandshake, accent: [] as number[] },
];
const looks: CardLook[] = ["plum", "white", "pink", "white"];

export default function Approach() {
  return (
    <Section tone="soft" glow="none">
      <SectionDecor side="left" />
      <Container>
        <SectionHeading label="How we work" title="What makes a Baobabs" accent="cohort different." />
        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {approach.map((a, i) => (
            <StaggerItem key={a.title}>
              <FeatureCard {...icons[i]} title={a.title} copy={a.copy} look={looks[i]} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
