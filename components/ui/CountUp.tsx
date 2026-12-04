"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ value, suffix = "", plain = false }: { value: number; suffix?: string; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(plain ? value : 0);

  useEffect(() => {
    if (!inView || plain) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, plain]);

  return (
    <span ref={ref} className="tabular-nums">
      {plain ? value : n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
