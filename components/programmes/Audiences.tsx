import { Briefcase, GraduationCap, HeartHandshake, Lightbulb, Route } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { audiences } from "@/content/site";

const icons = [
  { icon: GraduationCap, accent: [1] },
  { icon: Briefcase, accent: [1] },
  { icon: Route, accent: [0, 2] },
  { icon: Lightbulb, accent: [1, 2] },
  { icon: HeartHandshake, accent: [] as number[] },
];
const looks: CardLook[] = ["white", "pink", "white", "pink", "magenta"];

export default function Audiences() {
  return (
    <Section tone="page" dots>
      <Container>
        <SectionHeading
          label="Who it's for"
          title="Made for women at"
          accent="every starting point."
          intro="You don't need a perfect CV or a big network to join. You just need to be ready to grow."
        />
        <Stagger className="mt-16 flex flex-wrap justify-center gap-5" gap={0.08}>
          {audiences.map((a, i) => (
            <StaggerItem key={a.title} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
              <FeatureCard {...icons[i]} title={a.title} copy={a.copy} look={looks[i]} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
