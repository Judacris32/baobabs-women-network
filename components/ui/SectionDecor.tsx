import Image from "next/image";

/** Faded logo watermark in the corner plus soft waves along the bottom. */
export default function SectionDecor({ side = "right" }: { side?: "left" | "right" }) {
  return (
    <>
      <Image
        src="/logo-mark-pink.png"
        alt=""
        width={483}
        height={486}
        aria-hidden="true"
        className={`pointer-events-none absolute -z-10 h-64 w-64 opacity-50 dark:opacity-15 sm:h-80 sm:w-80 ${
          side === "right" ? "-right-10 -top-6" : "-left-10 -top-6 -scale-x-100"
        }`}
      />
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full" aria-hidden="true">
        <path d="M0 80 C240 40 420 110 720 80 C1000 52 1200 100 1440 70 V120 H0 Z" fill="var(--blush)" opacity="0.55" className="dark:opacity-20" />
        <path d="M0 100 C300 70 560 120 860 96 C1100 78 1280 110 1440 92 V120 H0 Z" fill="var(--blush)" className="dark:opacity-25" />
      </svg>
    </>
  );
}
