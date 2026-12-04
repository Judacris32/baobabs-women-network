import Image from "next/image";
import Link from "next/link";

/** Logo lockup. `onDark` swaps to the light-line mark for photos and deep bands. */
export default function Logo({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Baobabs Women Network home page">
      <span className="relative h-10 w-10 shrink-0">
        <Image
          src="/logo-mark.png"
          alt=""
          width={483}
          height={486}
          priority
          className={`absolute inset-0 h-10 w-10 transition-all duration-500 group-hover:-rotate-6 dark:opacity-0 ${onDark ? "opacity-0" : "opacity-100"}`}
        />
        <Image
          src="/logo-mark-light.png"
          alt=""
          width={483}
          height={486}
          priority
          className={`absolute inset-0 h-10 w-10 transition-all duration-500 group-hover:-rotate-6 dark:opacity-100 ${onDark ? "opacity-100" : "opacity-0"}`}
        />
      </span>
      <span className={`font-display text-[1.15rem] leading-none transition-colors duration-500 ${onDark ? "text-white" : "text-heading"}`}>
        Baobabs
        <span className={`mt-1 block font-sans text-[0.6rem] font-bold uppercase tracking-[0.26em] transition-colors duration-500 ${onDark ? "text-blush" : "text-brand-ink"}`}>
          Women Network
        </span>
      </span>
    </Link>
  );
}
