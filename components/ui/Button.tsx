import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "glass" | "light" | "gold";

const styles: Record<Variant, { base: string; badge: string }> = {
  primary: {
    base: "bg-brand text-on-brand hover:bg-brand-hover shadow-[0_14px_30px_-12px_rgb(216_27_125/0.6)]",
    badge: "bg-white/20 text-white group-hover:bg-white group-hover:text-brand",
  },
  outline: {
    base: "border border-line-strong text-heading hover:border-heading hover:bg-heading hover:text-page",
    badge: "bg-heading/10 text-heading group-hover:bg-page group-hover:text-heading",
  },
  glass: {
    base: "border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-plum",
    badge: "bg-white/20 text-white group-hover:bg-plum group-hover:text-white",
  },
  light: {
    base: "bg-mist text-plum hover:bg-gold hover:text-plum-ink",
    badge: "bg-plum/10 text-plum group-hover:bg-plum group-hover:text-gold",
  },
  gold: {
    base: "bg-gold text-plum-ink hover:bg-mist hover:text-plum",
    badge: "bg-plum-ink/10 text-plum-ink group-hover:bg-plum group-hover:text-white",
  },
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  onClick,
  type = "button",
  icon,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  icon?: ReactNode;
}) {
  const s = styles[variant];
  const cls = `group inline-flex items-center justify-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${s.base} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 ${s.badge}`}
        aria-hidden="true"
      >
        {icon ?? <ArrowUpRight className="h-4 w-4" />}
      </span>
    </>
  );

  if (href) {
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      const newTab = href.startsWith("http");
      return (
        <a href={href} className={cls} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
