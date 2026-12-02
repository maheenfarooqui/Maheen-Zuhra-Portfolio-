"use client";

import { motion } from "framer-motion";

const ROWS: { words: string[]; duration: number; reverse?: boolean }[] = [
  { words: ["Business Websites", " Online Stores", "Restaurant Ordering"], duration: 70 },
  { words: ["Booking Systems", "Mobile-Friendly", "WhatsApp Ready"], duration: 85, reverse: true },
  { words: ["WhatsApp Ready", "Booking Systems", "Mobile-Friendly"], duration: 75 },
];

/**
 * Near-invisible drifting typography behind the Hero content. Opacity
 * stays under 5% and movement is slow and linear — purely ambient
 * texture, not a message anyone is meant to read. Decorative only, so
 * it's hidden from assistive tech and ignores prefers-reduced-motion
 * gracefully (a static, motionless texture is a fine fallback since
 * it's already almost invisible).
 */
export function BackgroundWords() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="flex h-full flex-col justify-around py-20">
        {ROWS.map((row, i) => (
          <motion.div
            key={i}
            className="flex w-max shrink-0 gap-24 whitespace-nowrap"
            initial={{ x: row.reverse ? "-50%" : "0%" }}
            animate={{ x: row.reverse ? "0%" : "-50%" }}
            transition={{ duration: row.duration, ease: "linear", repeat: Infinity }}
          >
            {[...row.words, ...row.words, ...row.words, ...row.words].map((word, j) => (
              <span
                key={`${word}-${j}`}
                className="font-heading text-[90px] font-medium uppercase leading-none tracking-tight text-text-primary opacity-[0.04] lg:text-[90px]"
              >
                {word}
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}



