"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";
import { site } from "@/content/site";

/**
 * The original Baobabs logo at the centre of slowly turning orbits, with the
 * network's pillars floating around it.
 * light: full-colour logo on a soft blush panel (story sections)
 * dark:  light-line logo on deep plum (banners)
 */
const CHIPS = [
  { label: "Mentorship", cls: "left-[5%] top-[14%]", tone: "bg-gold text-plum-ink" },
  { label: "Leadership", cls: "right-[3%] top-[26%]", tone: "bg-plum text-white" },
  { label: "Community", cls: "left-[2%] bottom-[26%]", tone: "bg-magenta text-white" },
  { label: "Growth", cls: "right-[7%] bottom-[14%]", tone: "bg-white text-plum ring-1 ring-plum/10" },
];

export default function BrandOrbit({
  variant = "light",
  className = "",
  caption,
  showBadge = true,
}: {
  variant?: "light" | "dark";
  className?: string;
  caption?: ReactNode;
  showBadge?: boolean;
}) {
  const light = variant === "light";
  return (
    <div
      className={`relative isolate aspect-square w-full overflow-hidden rounded-[2.25rem] shadow-lift ${
        light
          ? "bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#fdeaf2_45%,#f8d6e6_100%)] ring-1 ring-white dark:bg-[radial-gradient(circle_at_50%_40%,#5d1a5b_0%,#4a0b42_60%,#2a0729_100%)] dark:ring-white/10"
          : "bg-[radial-gradient(circle_at_30%_20%,#7a1260_0%,#5a0d4f_45%,#2a0729_100%)] ring-1 ring-white/15"
      } ${className}`}
    >
      <div className={`absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${light ? "bg-white/70 dark:bg-magenta/20" : "bg-magenta/40"}`} aria-hidden="true" />
      <div className={`absolute -bottom-20 -left-10 h-64 w-64 rounded-full blur-3xl ${light ? "bg-gold/20" : "bg-gold/25"}`} aria-hidden="true" />

      {[88, 70, 52].map((size, i) => (
        <motion.div
          key={size}
          className={`absolute left-1/2 top-1/2 rounded-full border ${light ? "border-plum/10 dark:border-white/15" : "border-white/15"}`}
          style={{ width: `${size}%`, height: `${size}%`, x: "-50%", y: "-50%" }}
          animate={{ rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: 60 + i * 20, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          <span className={`absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full ${i === 1 ? "bg-gold" : "bg-magenta"}`} />
          <span className={`absolute -bottom-1 left-[20%] h-2 w-2 rounded-full ${light ? "bg-mauve/60" : "bg-white/70"}`} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
        className={`absolute left-1/2 top-1/2 flex h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
          light
            ? "bg-white shadow-[0_24px_60px_-20px_rgb(90_13_79/0.35)] ring-8 ring-white/60 dark:bg-[#fff7f9]"
            : "bg-white/[0.08] ring-1 ring-white/20 backdrop-blur-sm"
        }`}
      >
        <Image
          src={light ? "/logo-mark.png" : "/logo-mark-light.png"}
          alt="Baobabs Women Network logo"
          width={483}
          height={486}
          className="h-[66%] w-[66%] object-contain"
        />
      </motion.div>

      {CHIPS.map((c, i) => (
        <motion.span
          key={c.label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: EASE }}
          className={`absolute ${c.cls} rounded-full px-4 py-2 text-xs font-bold shadow-lift sm:text-sm ${c.tone}`}
        >
          <motion.span className="block" animate={{ y: [0, -6, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}>
            {c.label}
          </motion.span>
        </motion.span>
      ))}

      {caption}

      {showBadge && !caption && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 rounded-2xl px-5 py-2.5 text-center backdrop-blur-md ${
            light ? "bg-white/80 shadow-soft ring-1 ring-plum/10 dark:bg-white/10 dark:ring-white/15" : "border border-white/15 bg-white/10"
          }`}
        >
          <p className={`text-[0.65rem] font-bold uppercase tracking-[0.22em] ${light ? "text-accent-strong" : "text-gold"}`}>Growing since</p>
          <p className={`font-display text-lg ${light ? "text-heading" : "text-white"}`}>{site.founded}</p>
        </motion.div>
      )}
    </div>
  );
}
