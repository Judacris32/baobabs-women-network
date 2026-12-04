"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Heading reveal: each word slides up from behind a mask. The accent phrase
 * keeps its own styling (marker on light, gradient on dark).
 */
export default function SplitWords({
  text,
  accent,
  after,
  accentClass = "accent-marker",
  className = "",
  as = "h2",
  animateOnMount = false,
  delay = 0,
}: {
  text: string;
  accent?: string;
  after?: string;
  accentClass?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  animateOnMount?: boolean;
  delay?: number;
}) {
  const Tag = motion[as];
  const parts: { word: string; accent: boolean }[] = [
    ...text.split(" ").filter(Boolean).map((w) => ({ word: w, accent: false })),
    ...(accent ? accent.split(" ").filter(Boolean).map((w) => ({ word: w, accent: true })) : []),
    ...(after ? after.split(" ").filter(Boolean).map((w) => ({ word: w, accent: false })) : []),
  ];

  const trigger = animateOnMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-60px" } };

  return (
    <Tag
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}
      className={className}
      aria-label={[text, accent, after].filter(Boolean).join(" ")}
    >
      {parts.map((p, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
          <motion.span
            className={`inline-block ${p.accent ? accentClass : ""}`}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
            }}
          >
            {p.word}
          </motion.span>
          {i < parts.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
