"use client";

import { motion, type Variants } from "framer-motion";
import { ease, duration } from "@/lib/motion/variants";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

interface RevealTextProps {
  /** Each entry renders on its own line and reveals in sequence. */
  lines: string[];
  as?: Tag;
  className?: string;
  /** Base delay (seconds) before the first line starts revealing. */
  delay?: number;
  /** Stagger (seconds) between each line. */
  stagger?: number;
}

const lineVariants: Variants = {
  hidden: { y: "110%" },
  visible: ({ i, delay, stagger }: { i: number; delay: number; stagger: number }) => ({
    y: "0%",
    transition: {
      duration: duration.slow,
      ease,
      delay: delay + i * stagger,
    },
  }),
};

/**
 * Masks each line of text inside an overflow-hidden band and slides it
 * up into view. Used for the hero name and headline — the site's
 * signature "text reveal" motion (Design System §11).
 */
export function RevealText({
  lines,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.08,
}: RevealTextProps) {
  return (
    <Tag className={className}>
      {lines.map((text, i) => (
        <span key={text} className="block overflow-hidden">
          <motion.span
            className="block"
            custom={{ i, delay, stagger }}
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          >
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
