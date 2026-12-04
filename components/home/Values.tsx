import { MountainSnow, ShieldCheck, Sprout, Users } from "lucide-react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { story, values } from "@/content/site";

const icons = [
  { icon: ShieldCheck, accent: [1] },
  { icon: MountainSnow, accent: [1] },
  { icon: Users, accent: [3] },
  { icon: Sprout, accent: [2] },
];
const looks: CardLook[] = ["white", "plum", "white", "white"];

export default function Values({ tone = "tint" }: { tone?: "sun" | "tint" | "lilac" | "soft" | "page" }) {
  return (
    <Section tone={tone} glow="none">
      <SectionDecor />
      <Container>
        <SectionHeading
          label="Why the baobab"
          title="A tree that stands for"
          accent="everything we believe."
          intro="The baobab can live for thousands of years. It stores water for the dry season, shelters whole communities and grows from a single seed into a landmark. That's the kind of growth we want for every woman in our network."
        />

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <StaggerItem key={v.title}>
              <FeatureCard {...icons[i]} title={v.title} copy={v.copy} look={looks[i]} size="lg" />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-6">
          <figure className="relative overflow-hidden rounded-[1.75rem] bg-card px-8 py-12 text-center shadow-soft sm:px-16">
            <Image
              src="/logo-mark-pink.png"
              alt=""
              width={483}
              height={486}
              className="pointer-events-none absolute -bottom-10 -right-6 h-48 w-48 opacity-40 dark:opacity-15"
              aria-hidden="true"
            />
            <blockquote className="font-display relative mx-auto max-w-3xl text-2xl italic leading-snug text-heading sm:text-[2rem]">
              &ldquo;{story.quote}&rdquo;
            </blockquote>
            <figcaption className="relative mt-5 text-sm font-bold uppercase tracking-[0.2em] text-accent-strong">The Baobabs philosophy</figcaption>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
}
