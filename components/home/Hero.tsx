"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import SplitWords from "@/components/ui/SplitWords";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";
import { EASE } from "@/lib/motion";

const SLIDES = heroes.home.map((src, i) => ({ src, alt: heroImages.home[i]?.alt ?? "", pos: heroImages.home[i]?.position ?? "center" }));
const DURATION = 6500;

const heroStats = [
  { value: "1,110+", label: "Participants reached" },
  { value: "600+", label: "Girls mentored" },
  { value: "2021", label: "Growing since" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
    return () => window.clearInterval(id);
  }, [index]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-deep-plum pb-16 pt-32">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4, ease: EASE }, scale: { duration: DURATION / 1000 + 1.4, ease: "linear" } }}
          >
            <Image
              src={SLIDES[index].src}
              alt={SLIDES[index].alt}
              fill
              priority={index === 0}
              placeholder="blur"
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: SLIDES[index].pos }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep-plum/75 via-deep-plum/35 to-deep-plum/85" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgb(42_7_41/0.62)_0%,rgb(42_7_41/0.28)_60%,transparent_100%)]" aria-hidden="true" />

      <motion.div style={{ opacity: fade }} className="hero-text w-full">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease: EASE }}>
              <Kicker tone="dark">Mentorship for young African women</Kicker>
            </motion.div>

            <SplitWords
              as="h1"
              animateOnMount
              delay={0.45}
              text="Empowering women. Growing leaders."
              accent="Creating impact."
              accentClass="accent-glow"
              className="font-display mt-6 text-[2.75rem] leading-[1.02] tracking-[-0.025em] text-white sm:text-7xl lg:text-[5.4rem]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: EASE }}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
            >
              A community of mentors and mentees rooted in resilience. We give young African women the guidance, networks and
              opportunities to build careers, businesses and lives of purpose.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
            >
              <Button href="/join">Join the network</Button>
              <Button href="/get-involved" variant="glass">
                Partner with us
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
              className="mt-14 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/15 rounded-3xl border border-white/15 bg-white/[0.07] py-5 backdrop-blur-md"
            >
              {heroStats.map((s) => (
                <div key={s.label} className="px-2">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl text-white sm:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-xs text-white/70 sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </Container>
      </motion.div>

      {/* slide progress */}
      <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Hero photos">
        {SLIDES.map((s, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => setIndex(i)}
            className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/25"
          >
            {i === index && (
              <motion.span
                key={`bar-${index}`}
                className="absolute inset-y-0 left-0 rounded-full bg-gold"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: DURATION / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
