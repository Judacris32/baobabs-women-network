import { Compass, Target } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Image from "next/image";
import { mission, vision } from "@/content/site";

export default function MissionVision() {
  const items = [
    { icon: Target, title: "Our mission", copy: mission, card: "bg-white/[0.07] border-white/15", iconCls: "bg-vibrant text-white" },
    { icon: Compass, title: "Our vision", copy: vision, card: "bg-gold border-gold", iconCls: "bg-plum text-gold", dark: true },
  ];
  return (
    <Section tone="berry">
      <Image src="/logo-mark-light.png" alt="" width={483} height={486} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]" />
      <Container className="relative">
        <SectionHeading tone="dark" label="Mission & vision" title="Why we exist," accent="and where we're going." />
        <Stagger className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2" gap={0.14}>
          {items.map(({ icon: Icon, title, copy, card, iconCls, dark }) => (
            <StaggerItem key={title}>
              <article className={`h-full rounded-[2rem] border p-9 transition-transform duration-500 hover:-translate-y-1.5 sm:p-12 ${card}`}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconCls}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className={`font-display mt-8 text-3xl ${dark ? "text-plum-ink" : "text-white"}`}>{title}</h3>
                <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-plum-ink/90" : "text-on-band-muted"}`}>{copy}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
