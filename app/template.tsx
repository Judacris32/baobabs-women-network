"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Page transition: a plum curtain lifts away as each page arrives. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        style={{ originY: 0 }}
        className="pointer-events-none fixed inset-0 z-[90] bg-gradient-to-b from-plum to-deep-plum"
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
        {children}
      </motion.div>
    </>
  );
}
