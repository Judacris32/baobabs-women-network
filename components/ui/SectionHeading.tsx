"use client";

import { motion } from "framer-motion";
import Kicker from "./Kicker";
import SplitWords from "./SplitWords";
import { EASE } from "@/lib/motion";

export default function SectionHeading({
  label,
  title,
  accent,
  after,
  intro,
  tone = "light",
  align = "center",
  as = "h2",
  className = "",
}: {
  label?: string;
  title: string;
  accent?: string;
  after?: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  const dark = tone === "dark";
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Kicker tone={tone}>{label}</Kicker>
        </motion.div>
      )}
      <SplitWords
        as={as}
        text={title}
        accent={accent}
        after={after}
        accentClass={dark ? "accent-glow" : "accent-marker"}
        className={`font-display mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem] ${
          dark ? "text-on-band" : "text-heading"
        }`}
      />
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className={`mt-6 max-w-2xl text-[1.05rem] leading-relaxed sm:text-lg ${dark ? "text-on-band-muted" : "text-muted"}`}
        >
          {intro}
        </motion.p>
      )}

    </div>
  );
}
