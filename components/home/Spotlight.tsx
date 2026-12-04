"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import {
  BadgeCheck,
  Briefcase,
  Compass,
  Cpu,
  GraduationCap,
  Lightbulb,
  PiggyBank,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { digitalFutures } from "@/content/site";
import { mentorImages } from "@/lib/images";

const gainIcons: LucideIcon[] = [Users, Lightbulb, Cpu, Compass, Briefcase, Sparkles, PiggyBank];
const tracks = ["Technology", "Finance", "Project management", "Career growth"];

/** A designed "programme pass" card that tilts gently toward the cursor. */
function ProgrammeCard() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 18 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div className="[perspective:1200px]" onMouseMove={onMove} onMouseLeave={() => (mx.set(0), my.set(0))}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#e43a9a_0%,#b0126a_38%,#5a0d4f_78%,#3b0a3a_100%)] p-8 text-white shadow-[0_50px_90px_-30px_rgb(0_0_0/0.65)] ring-1 ring-white/20 sm:p-10"
      >
        {/* decoration */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[28px] border-white/[0.07]" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-vibrant/30 blur-3xl" aria-hidden="true" />
        <div className="bg-dots absolute inset-0 opacity-30 [mask-image:linear-gradient(180deg,transparent,#000)]" aria-hidden="true" />

        <div className="relative flex items-center justify-between" style={{ transform: "translateZ(40px)" }}>
          <span className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
              <Image src="/logo-mark-light.png" alt="" width={483} height={486} className="h-7 w-7" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">Programme</span>
          </span>
          <span className="rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-plum-ink">{digitalFutures.cohort}</span>
        </div>

        <div className="relative mt-12" style={{ transform: "translateZ(60px)" }}>
          <p className="font-display text-[2.6rem] leading-[1.02] sm:text-5xl">
            Baobab Digital
            <br />
            <span className="italic text-gold">Futures</span>
          </p>
          <p className="mt-4 max-w-xs text-white/85">{digitalFutures.pitch}</p>
        </div>

        <div className="relative mt-9 flex flex-wrap gap-2" style={{ transform: "translateZ(30px)" }}>
          {tracks.map((t) => (
            <span key={t} className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm">
              {t}
            </span>
          ))}
        </div>

        <div className="relative mt-10 flex items-center justify-between border-t border-white/15 pt-6" style={{ transform: "translateZ(20px)" }}>
          <div className="flex -space-x-3">
            {digitalFutures.mentors
              .filter((m) => m.image)
              .map((m) => (
                <span key={m.image} className="relative h-11 w-11 overflow-hidden rounded-full bg-plum ring-2 ring-[#4a0b42]">
                  <Image
                    src={mentorImages[m.image as keyof typeof mentorImages]}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="44px"
                    className="origin-[50%_30%] scale-[1.75] object-cover object-[50%_28%]"
                  />
                </span>
              ))}
          </div>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-white/85">
            <GraduationCap className="h-4 w-4 text-gold" /> Guided by industry mentors
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Spotlight({ showDetails = true }: { showDetails?: boolean }) {
  return (
    <Section tone="berry" id="digital-futures">
      <Container className="relative">
        <SectionHeading tone="dark" label="Programme spotlight" title="Baobab Digital" accent="Futures." intro={digitalFutures.intro} />

        <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <ProgrammeCard />
          </Reveal>

          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">What you&apos;ll gain</p>
            </Reveal>
            <Stagger className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2" gap={0.05}>
              {digitalFutures.gains.map((g, i) => {
                const Icon = gainIcons[i] ?? BadgeCheck;
                return (
                  <StaggerItem key={g}>
                    <div className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3.5 transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/[0.13]">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-plum-ink">
                        <Icon className="h-[1.1rem] w-[1.1rem]" />
                      </span>
                      <span className="text-[0.97rem] font-semibold text-white">{g}</span>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
            <Reveal delay={0.1}>
              <div className="mt-6 flex gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-5">
                <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Who can apply</p>
                  <p className="mt-1.5 text-white/90">{digitalFutures.whoCanApply}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/join" variant="gold">
                  Apply for the next cohort
                </Button>
                {showDetails && (
                  <Button href="/programmes#digital-futures" variant="glass">
                    Programme details
                  </Button>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
