"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navLinks, site } from "@/content/site";
import { EASE } from "@/lib/motion";

/**
 * Split islands: logo, links and actions float as three separate glass pills
 * over the hero, then merge into one solid bar once you scroll.
 */
export default function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 260 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  // Every page opens on a photo hero, except the log in and sign up pages.
  const solidPage = ["/login", "/signup"].some((p) => pathname.startsWith(p));
  const onPhoto = !scrolled && !solidPage;

  // Islands are separate glass pills at the top, and dissolve into one bar on scroll.
  const island = onPhoto
    ? "rounded-full border border-white/20 bg-white/[0.1] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] backdrop-blur-xl"
    : "rounded-full border border-transparent bg-transparent";

  return (
    <>
      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-magenta via-vibrant to-gold"
        aria-hidden="true"
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -130 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6"
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            onPhoto
              ? "rounded-full border border-transparent p-0"
              : "rounded-full border border-line bg-[var(--nav-glass)] p-1.5 shadow-lift backdrop-blur-xl"
          }`}
        >
          {/* Island 1: logo */}
          <div className={`flex items-center py-1.5 pl-3 pr-5 transition-all duration-500 ${island}`}>
            <Logo onDark={onPhoto} />
          </div>

          {/* Island 2: links */}
          <nav
            className={`hidden px-2 py-1.5 transition-all duration-500 xl:block ${island}`}
            aria-label="Main"
            onMouseLeave={() => setHovered(null)}
          >
            <ul className="flex items-center gap-0.5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href} className="relative" onMouseEnter={() => setHovered(link.href)}>
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className={`absolute inset-0 rounded-full ${onPhoto ? "bg-white/15" : "bg-tint"}`}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-4 py-2.5 text-[0.92rem] font-semibold transition-colors duration-300 ${
                        onPhoto
                          ? active
                            ? "text-white"
                            : "text-white/80 hover:text-white"
                          : active
                            ? "text-heading"
                            : "text-muted hover:text-heading"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute bottom-1 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-magenta to-gold"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Island 3: actions */}
          <div className={`flex items-center gap-2 p-1.5 transition-all duration-500 ${island}`}>
            <ThemeToggle tone={onPhoto ? "onPhoto" : "auto"} />
            <Link
              href="/login"
              className={`hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-500 lg:inline-flex ${
                onPhoto ? "text-white hover:bg-white/15" : "text-heading hover:bg-tint"
              }`}
            >
              Log in
            </Link>
            <Link
              href="/join"
              className="group hidden items-center gap-2.5 rounded-full bg-brand py-1.5 pl-5 pr-1.5 text-sm font-semibold text-on-brand transition-colors duration-500 hover:bg-brand-hover sm:inline-flex"
            >
              Join the network
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-brand">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-500 xl:hidden ${
                onPhoto ? "bg-white text-plum hover:bg-gold hover:text-plum-ink" : "bg-heading text-page hover:bg-brand hover:text-on-brand"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              Menu
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="bg-berry fixed inset-0 z-[80] flex flex-col overflow-y-auto text-white"
          >
            <div className="relative flex items-center justify-between px-5 pt-5">
              <Logo onDark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-plum transition-colors duration-500 hover:bg-gold hover:text-plum-ink"
              >
                Close
              </button>
            </div>
            <nav className="relative mt-10 flex-1 px-6" aria-label="Mobile">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
                className="space-y-1"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{ hidden: { y: 40, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } } }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`font-display flex items-center gap-3 py-1.5 text-[2.6rem] leading-tight transition-colors duration-300 hover:text-gold ${
                        isActive(link.href) ? "text-gold" : "text-white"
                      }`}
                    >
                      {isActive(link.href) && <span className="h-2 w-2 rounded-full bg-gold" />}
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/join"
                  onClick={() => setOpen(false)}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 font-semibold text-plum-ink transition-colors duration-500 hover:bg-white hover:text-plum"
                >
                  Join the network
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-plum text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors duration-500 hover:bg-white hover:text-plum"
                >
                  Log in
                </Link>
              </motion.div>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 pb-10 pt-6 text-sm text-white/75"
            >
              <a href={`mailto:${site.email}`} className="font-display text-lg text-white transition-colors hover:text-gold">
                {site.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
