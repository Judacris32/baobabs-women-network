import Image from "next/image";
import { Expand } from "lucide-react";
import { mentorImages } from "@/lib/images";

/** Image-only mentor card: names and roles are already on each photo card. */
export default function MentorCard({
  image,
  name,
  title,
  onClick,
  sizes = "(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw",
  onDark = false,
}: {
  onDark?: boolean;
  image: string;
  name: string;
  title: string;
  onClick?: () => void;
  sizes?: string;
}) {
  const src = mentorImages[image as keyof typeof mentorImages];
  const inner = (
    <div className="relative overflow-hidden rounded-[1.4rem] bg-plum">
      <Image
        src={src}
        alt={`${name}, ${title}, Baobabs Women Network mentor`}
        placeholder="blur"
        sizes={sizes}
        className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      {onClick && (
        <span className="absolute right-3 top-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white text-plum opacity-0 shadow-lift transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <Expand className="h-4 w-4" />
        </span>
      )}
    </div>
  );
  const cls = `group block w-full rounded-[1.75rem] border p-2 transition-all duration-500 hover:-translate-y-1.5 ${
    onDark
      ? "border-white/15 bg-white/[0.08] hover:border-gold/50 hover:bg-white/[0.14]"
      : "border-line bg-card shadow-soft hover:border-brand/40 hover:shadow-lift"
  }`;
  return onClick ? (
    <button type="button" onClick={onClick} className={cls} aria-label={`View ${name}'s card larger`}>
      {inner}
    </button>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
