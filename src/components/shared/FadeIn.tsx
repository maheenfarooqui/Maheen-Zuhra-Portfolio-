"use client";

import { motion } from "framer-motion";
import { ease, duration } from "@/lib/motion/variants";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before this element starts animating in. */
  delay?: number;
  /** Vertical offset (px) it slides up from. Set to 0 for a pure fade. */
  y?: number;
}

/**
 * Fade + slide entrance, used for every secondary element in the Hero
 * (label, description, button row). Plays once on mount — no scroll
 * re-trigger, since the Hero is always above the fold on load.
 */
export function FadeIn({ children, className = "", delay = 0, y = 16 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.base, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
