import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import DuoIcon from "./DuoIcon";
import CardWave from "./CardWave";

export type CardLook = "white" | "pink" | "plum" | "magenta";

const looks: Record<CardLook, { card: string; tile: string; icon: string; title: string; copy: string; wave: string }> = {
  white: {
    card: "bg-card border border-line",
    tile: "bg-tint",
    icon: "text-plum dark:text-mist",
    title: "text-heading",
    copy: "text-body/85",
    wave: "var(--tint)",
  },
  pink: {
    card: "bg-[linear-gradient(160deg,var(--soft)_0%,var(--tint)_100%)] border border-white/70 dark:border-line",
    tile: "bg-card",
    icon: "text-plum dark:text-mist",
    title: "text-heading",
    copy: "text-body/85",
    wave: "var(--card)",
  },
  plum: {
    card: "bg-[linear-gradient(150deg,#6e1059_0%,#4a0b42_100%)]",
    tile: "bg-white/15",
    icon: "text-white",
    title: "text-white",
    copy: "text-mist/90",
    wave: "#9c1670",
  },
  magenta: {
    card: "bg-[linear-gradient(150deg,#d81b7d_0%,#a8106a_100%)]",
    tile: "bg-white/20",
    icon: "text-white",
    title: "text-white",
    copy: "text-white",
    wave: "#8e0d5a",
  },
};

/** The reference card: icon tile, bold serif title, gold bar, copy, wave footer. */
export default function FeatureCard({
  icon,
  accent,
  title,
  copy,
  look = "white",
  size = "md",
  children,
  className = "",
}: {
  icon: LucideIcon;
  accent?: number[];
  title: string;
  copy?: string;
  look?: CardLook;
  size?: "md" | "lg";
  children?: ReactNode;
  className?: string;
}) {
  const l = looks[look];
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${l.card} ${
        size === "lg" ? "p-8 pb-20 sm:p-9 sm:pb-20" : "p-7 pb-16"
      } ${className}`}
    >
      <span
        className={`flex items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${l.tile} ${
          size === "lg" ? "h-16 w-16" : "h-14 w-14"
        }`}
      >
        <DuoIcon icon={icon} accent={accent} base={l.icon} className={size === "lg" ? "h-8 w-8" : "h-7 w-7"} />
      </span>
      <h3 className={`font-display mt-6 font-semibold leading-tight tracking-[-0.01em] ${l.title} ${size === "lg" ? "text-[1.75rem]" : "text-[1.4rem]"}`}>
        {title}
      </h3>
      <span className="mt-3 block h-1.5 w-12 rounded-full bg-gold transition-all duration-500 group-hover:w-20" aria-hidden="true" />
      {copy && <p className={`mt-4 leading-relaxed ${l.copy} ${size === "lg" ? "text-[1.05rem]" : "text-[0.98rem]"}`}>{copy}</p>}
      {children}
      <CardWave fill={l.wave} />
    </article>
  );
}
