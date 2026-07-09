"use client";

import { motion } from "framer-motion";
import { ease, duration } from "@/lib/motion/variants";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Fade + slide entrance triggered once an element scrolls into view.
 * Counterpart to FadeIn (which animates on mount) — use this for any
 * content below the fold, per Design System §11.
 */
export function Reveal({ children, className = "", delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: duration.slow, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
