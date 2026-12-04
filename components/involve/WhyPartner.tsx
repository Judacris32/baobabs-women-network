import { BookOpen, Laptop, MapPin, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import DuoIcon from "@/components/ui/DuoIcon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { stats, supportMakes } from "@/content/site";

const icons: { icon: LucideIcon; accent: number[] }[] = [
  { icon: Users, accent: [1, 2] },
  { icon: Laptop, accent: [1] },
  { icon: BookOpen, accent: [0] },
  { icon: MapPin, accent: [1] },
];

export default function WhyPartner() {
  return (
    <Section tone="berry">
      <Container className="relative">
        <SectionHeading
          tone="dark"
          label="Why partner with us"
          title="Back a network that's"
          accent="already working."
          intro="Since 2021 we've reached more than a thousand young women. With the right partners, the next thousand comes faster."
        />
        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3" gap={0.1}>
          {stats.slice(0, 3).map((s) => (
            <StaggerItem key={s.label}>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-7 text-center">
                <p className="font-display text-5xl font-semibold text-white">
                  <CountUp value={s.value} suffix={s.suffix} plain={"plain" in s && s.plain} />
                </p>
                <p className="mt-2 font-semibold text-gold">{s.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-gold">What your support makes possible</p>
        </Reveal>
        <Stagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
          {supportMakes.map((m, i) => (
            <StaggerItem key={m.title}>
              <div className="group h-full rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.1]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition-transform duration-500 group-hover:-rotate-6">
                  <DuoIcon {...icons[i]} base="text-white" className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-lg font-semibold leading-snug text-white">{m.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-on-band-muted">{m.copy}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
