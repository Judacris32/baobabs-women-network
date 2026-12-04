"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  BookOpen,
  ChartColumnIncreasing,
  DoorOpen,
  Eye,
  FileText,
  Goal,
  Hammer,
  Handshake,
  Link2,
  Mail,
  MessagesSquare,
  PartyPopper,
  Rocket,
  Send,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import DuoIcon from "@/components/ui/DuoIcon";
import CardWave from "@/components/ui/CardWave";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { steps } from "@/content/site";

type StepIcon = { icon: LucideIcon; accent: number[] };

export const stepIconSets: Record<"apply" | "journey" | "partner", StepIcon[]> = {
  apply: [
    { icon: FileText, accent: [3, 4] },
    { icon: Eye, accent: [1] },
    { icon: Link2, accent: [1] },
    { icon: Sprout, accent: [0, 1] },
    { icon: Send, accent: [1] },
  ],
  journey: [
    { icon: DoorOpen, accent: [3, 4] },
    { icon: Goal, accent: [0] },
    { icon: BookOpen, accent: [0] },
    { icon: Hammer, accent: [0] },
    { icon: PartyPopper, accent: [1, 2, 3, 4] },
  ],
  partner: [
    { icon: Mail, accent: [0] },
    { icon: MessagesSquare, accent: [1] },
    { icon: Handshake, accent: [0, 1] },
    { icon: Rocket, accent: [0] },
    { icon: ChartColumnIncreasing, accent: [1] },
  ],
};

export default function HowItWorks({
  tone = "tint",
  items = steps,
  label = "How it works",
  title = "From application to",
  accent = "alumni.",
  intro = "Joining is simple. Growing takes a little longer, and we will walk with you every step of the way.",
  iconSet = "apply",
}: {
  iconSet?: keyof typeof stepIconSets;
  tone?: "soft" | "page" | "tint" | "lilac";
  items?: readonly { title: string; copy: string }[];
  label?: string;
  title?: string;
  accent?: string;
  intro?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section tone={tone} glow="none">
      <SectionDecor />
      <Container>
        <SectionHeading label={label} title={title} accent={accent} intro={intro} />

        <div ref={ref} className="relative mt-16">
          {/* connecting line through the icon circles (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-[2.9rem] hidden h-[3px] rounded-full bg-line lg:block" aria-hidden="true" />
          <motion.div
            style={{ scaleX: scale }}
            className="absolute left-[10%] right-[10%] top-[2.9rem] hidden h-[3px] origin-left rounded-full bg-[linear-gradient(90deg,#d81b7d_0%,#d81b7d_22%,#f4b400_28%,#f4b400_45%,#d81b7d_52%,#d81b7d_72%,#f4b400_78%,#f4b400_100%)] lg:block"
            aria-hidden="true"
          />

          <Stagger className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4" gap={0.12}>
            {items.map((s, i) => {
              const set = stepIconSets[iconSet];
              const ic = set[i % set.length];
              const plum = i % 2 === 0;
              return (
                <StaggerItem key={s.title} className="flex flex-col items-center">
                  <span
                    className={`relative z-10 flex h-[5.8rem] w-[5.8rem] items-center justify-center rounded-full border-[6px] border-white shadow-lift dark:border-grape ${
                      plum ? "bg-[linear-gradient(150deg,#7a1260,#4a0b42)]" : "bg-[linear-gradient(150deg,#e43a9a,#b0126a)]"
                    }`}
                  >
                    <DuoIcon icon={ic.icon} accent={ic.accent} base="text-white" className="h-9 w-9" />
                  </span>
                  <div className="relative -mt-7 flex w-full flex-1 flex-col overflow-hidden rounded-[1.6rem] border border-line bg-card px-6 pb-16 pt-[4.6rem] shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <span className="absolute left-1/2 top-10 -translate-x-1/2 rounded-full bg-tint px-3.5 py-1 text-sm font-extrabold text-heading">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-heading">{s.title}</h3>
                    <span className="mt-3 block h-1.5 w-12 rounded-full bg-gold" aria-hidden="true" />
                    <p className="mt-4 text-[0.97rem] leading-relaxed text-body/85">{s.copy}</p>
                    <CardWave />
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
