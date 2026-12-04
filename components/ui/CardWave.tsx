/** The soft wave and gold swoosh that sit along the bottom of each card. */
export default function CardWave({ fill = "var(--tint)", line = "#f4b400", className = "" }: { fill?: string; line?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 70"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full ${className}`}
      aria-hidden="true"
    >
      <path d="M0 70 V52 C70 66 150 34 230 40 C300 45 350 22 400 12 V70 Z" fill={fill} opacity="0.9" />
      <path d="M170 60 C250 52 320 26 400 10" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
