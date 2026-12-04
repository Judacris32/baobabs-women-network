import { Briefcase, Compass, Cpu, GraduationCap, HandCoins, MicVocal, Palette, Rocket } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { mentorTypes } from "@/content/site";

const icons = [
  { icon: GraduationCap, accent: [1] },
  { icon: Briefcase, accent: [1] },
  { icon: Cpu, accent: [13] },
  { icon: Rocket, accent: [0] },
  { icon: Compass, accent: [0] },
  { icon: Palette, accent: [1, 2, 3, 4] },
  { icon: MicVocal, accent: [2] },
  { icon: HandCoins, accent: [3, 4] },
];
const looks: CardLook[] = ["white", "pink", "plum", "white", "pink", "white", "white", "magenta"];

export default function MentorTypes() {
  return (
    <Section tone="soft" glow="none">
      <SectionDecor />
      <Container>
        <SectionHeading
          label="Who shows up for you"
          title="Not motivational posters."
          accent="Real women."
          intro="Women who have built real careers and keep showing up, again and again, so you don't have to figure it all out alone."
        />
        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
          {mentorTypes.map((t, i) => (
            <StaggerItem key={t.title}>
              <FeatureCard {...icons[i]} title={t.title} copy={t.copy} look={looks[i]} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
