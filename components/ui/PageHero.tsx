"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import Container from "./Container";
import Kicker from "./Kicker";
import SplitWords from "./SplitWords";
import { EASE } from "@/lib/motion";

export default function PageHero({
  image,
  imageAlt,
  crumb,
  label,
  title,
  accent,
  after,
  intro,
  position = "center",
  children,
}: {
  image: StaticImageData;
  imageAlt: string;
  crumb: string;
  label: string;
  title: string;
  accent?: string;
  after?: string;
  intro?: string;
  position?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-deep-plum pb-20 pt-36 sm:min-h-[72vh] sm:pt-40">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="absolute inset-0"
        >
          <Image src={image} alt={imageAlt} fill priority placeholder="blur" sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep-plum/75 via-deep-plum/35 to-deep-plum/85" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgb(42_7_41/0.62)_0%,rgb(42_7_41/0.28)_60%,transparent_100%)]" aria-hidden="true" />

      <Container className="hero-text relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mb-7 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/85 backdrop-blur-md"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span className="text-white">{crumb}</span>
          </motion.nav>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <Kicker tone="dark">{label}</Kicker>
          </motion.div>
          <SplitWords
            as="h1"
            animateOnMount
            delay={0.35}
            text={title}
            accent={accent}
            after={after}
            accentClass="accent-glow"
            className="font-display mt-5 text-[2.6rem] leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl"
          />
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
            >
              {intro}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
              className="mt-9"
            >
              {children}
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
