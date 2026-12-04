import type { ReactNode } from "react";

export type Tone = "page" | "soft" | "tint" | "card" | "lilac" | "sun" | "band" | "berry" | "gold";

const tones: Record<Tone, string> = {
  page: "bg-page text-body",
  soft: "bg-soft text-body",
  tint: "bg-tint text-body",
  card: "bg-card text-body",
  lilac: "bg-lilac text-body",
  sun: "bg-sun text-body",
  band: "bg-band text-on-band",
  berry: "bg-berry text-on-band",
  gold: "bg-gold text-plum-ink",
};

/** Light sections get a soft decorative glow so no two feel identical. */
const glows: Partial<Record<Tone, string>> = {
  page: "bg-blush/40 dark:bg-grape/40",
  lilac: "bg-mauve/20 dark:bg-magenta/10",
  sun: "bg-gold/25 dark:bg-gold/10",
  tint: "bg-white/60 dark:bg-magenta/10",
  card: "bg-blush/50 dark:bg-magenta/10",
  soft: "bg-lilac dark:bg-magenta/10",
};

export default function Section({
  children,
  tone = "page",
  id,
  className = "",
  tight = false,
  dots = false,
  glow = "right",
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  tight?: boolean;
  dots?: boolean;
  glow?: "left" | "right" | "none";
}) {
  const g = glows[tone];
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden ${tight ? "py-16 sm:py-20" : "py-20 sm:py-28 lg:py-32"} ${tones[tone]} transition-colors duration-500 ${className}`}
    >
      {dots && (
        <div
          className="bg-dots pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
          aria-hidden="true"
        />
      )}
      {g && glow !== "none" && (
        <div
          className={`pointer-events-none absolute -z-10 h-[28rem] w-[28rem] rounded-full blur-3xl ${g} ${
            glow === "left" ? "-left-40 top-10" : "-right-40 -top-20"
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </section>
  );
}
