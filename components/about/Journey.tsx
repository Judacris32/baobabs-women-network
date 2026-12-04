"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sprout } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { journey } from "@/content/site";
import { EASE } from "@/lib/motion";

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 70%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section tone="tint">
      <Container>
        <SectionHeading label="Our journey so far" title="From one seed" accent="to a growing network." />
        <div ref={ref} className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute left-5 top-0 h-full w-[3px] rounded-full bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-5 top-0 h-full w-[3px] origin-top rounded-full bg-gradient-to-b from-magenta via-vibrant to-gold md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <ol className="space-y-10 md:space-y-14">
            {journey.map((j, i) => {
              const right = i % 2 === 1;
              return (
                <li key={j.title} className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16">
                  <span
                    className="absolute left-5 top-7 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-tint bg-brand shadow-lift md:left-1/2"
                    aria-hidden="true"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: right ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className={`ml-12 md:ml-0 ${right ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}
                  >
                    <div className="rounded-[1.5rem] border border-line bg-card p-7 shadow-soft">
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-ink">{j.when}</p>
                      <h3 className="font-display mt-2 text-2xl text-heading">{j.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{j.copy}</p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
            <li className="relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: EASE }}
                className="relative z-10 ml-12 rounded-[1.75rem] bg-plum p-9 text-center shadow-lift md:mx-auto md:ml-auto md:max-w-xl dark:bg-grape"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-plum-ink">
                  <Sprout className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-3xl text-white">What&apos;s next</h3>
                <p className="mx-auto mt-3 max-w-md text-mist/85">
                  More cohorts, more mentors and more partners. The next chapter could include you.
                </p>
                <div className="mt-7 flex justify-center">
                  <Button href="/join" variant="gold">
                    Be part of it
                  </Button>
                </div>
              </motion.div>
            </li>
          </ol>
        </div>
      </Container>
    </Section>
  );
}
