import { CalendarHeart, GraduationCap, Palette, Presentation, Scale, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import DuoIcon from "@/components/ui/DuoIcon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { site, volunteerRoles } from "@/content/site";

const icons: { icon: LucideIcon; accent: number[] }[] = [
  { icon: Users, accent: [1, 2] },
  { icon: Presentation, accent: [2] },
  { icon: CalendarHeart, accent: [1] },
  { icon: Palette, accent: [1, 2, 3, 4] },
  { icon: GraduationCap, accent: [1] },
  { icon: Scale, accent: [0, 1] },
];

export default function Volunteer() {
  return (
    <Section tone="page" dots>
      <Container>
        <SectionHeading
          label="Volunteer with us"
          title="Give your time,"
          accent="change a story."
          intro="Not every gift is money. These are some of the ways women and men lend their skills to the network."
        />
        <Stagger className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" gap={0.06}>
          {volunteerRoles.map((r, i) => (
            <StaggerItem key={r.title}>
              <div className="group flex h-full items-start gap-5 rounded-[1.5rem] border border-line bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-tint transition-transform duration-500 group-hover:-rotate-6">
                  <DuoIcon {...icons[i]} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-heading">{r.title}</h3>
                  <span className="mt-2 block h-1 w-10 rounded-full bg-gold" aria-hidden="true" />
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{r.copy}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button href={`mailto:${site.email}?subject=${encodeURIComponent("I'd like to volunteer")}`}>I&apos;d like to volunteer</Button>
        </Reveal>
      </Container>
    </Section>
  );
}
