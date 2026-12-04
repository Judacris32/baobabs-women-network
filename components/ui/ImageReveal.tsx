"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Clip-path wipe plus a settle from zoom. The clip sits on an inner layer so
 * the outer wrapper is always measurable by the in-view observer.
 */
export default function ImageReveal({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority,
  position = "center",
  delay = 0,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-plum ${className}`}
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, delay, ease: EASE } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.6, delay, ease: EASE } } }}
        >
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} placeholder="blur" className="object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
