import { Award, BookOpen, ChartColumnIncreasing, Cpu, HeartHandshake, Rocket, Share2, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { focusAreas } from "@/content/site";

export const focusIconSet = {
  mentorship: { icon: Users, accent: [1, 2] },
  career: { icon: ChartColumnIncreasing, accent: [1] },
  leadership: { icon: Award, accent: [1] },
  entrepreneurship: { icon: Rocket, accent: [0] },
  technology: { icon: Cpu, accent: [13] },
  personal: { icon: HeartHandshake, accent: [] as number[] },
  networking: { icon: Share2, accent: [1] },
  knowledge: { icon: BookOpen, accent: [0] },
} as const;

// Same colour rhythm as the reference grid.
const looks: CardLook[] = ["plum", "white", "pink", "white", "white", "magenta", "pink", "white"];

export default function FocusAreas() {
  return (
    <Section tone="soft" glow="none">
      <SectionDecor />
      <Container>
        <SectionHeading
          label="What we focus on"
          title="Eight ways we help you"
          accent="grow."
          intro="These eight areas run through every mentorship, cohort and conversation, so you leave with new skills, more confidence and people in your corner."
        />
        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
          {focusAreas.map((f, i) => (
            <StaggerItem key={f.key}>
              <FeatureCard
                icon={focusIconSet[f.key].icon}
                accent={[...focusIconSet[f.key].accent]}
                title={f.title}
                copy={f.short}
                look={looks[i]}
              />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/programmes" variant="outline">
            Explore our programmes
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
