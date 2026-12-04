import type { LucideIcon } from "lucide-react";

/**
 * Two-tone icon: the main strokes in one colour and chosen parts in gold,
 * like the reference cards. `accent` lists the icon's part indexes (0-based).
 */
const GOLD: Record<number, string> = {
  0: "[&>:nth-child(1)]:stroke-gold",
  1: "[&>:nth-child(2)]:stroke-gold",
  2: "[&>:nth-child(3)]:stroke-gold",
  3: "[&>:nth-child(4)]:stroke-gold",
  4: "[&>:nth-child(5)]:stroke-gold",
  13: "[&>:nth-child(14)]:stroke-gold",
};

export default function DuoIcon({
  icon: Icon,
  accent = [],
  className = "h-8 w-8",
  base = "text-plum dark:text-mist",
}: {
  icon: LucideIcon;
  accent?: number[];
  className?: string;
  base?: string;
}) {
  return <Icon className={`${className} ${base} ${accent.map((i) => GOLD[i] ?? "").join(" ")}`} strokeWidth={1.8} aria-hidden="true" />;
}
