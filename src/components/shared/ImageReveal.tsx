"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "framer-motion";
import { ease, duration } from "@/lib/motion/variants";

interface ImageRevealProps extends Omit<ImageProps, "className"> {
  containerClassName?: string;
  imageClassName?: string;
  delay?: number;
  /**
   * false (default) — reveals immediately on mount, via `animate`.
   * Used above the fold (e.g. the Hero portrait).
   * true — reveals once when scrolled into view, via `whileInView`.
   * Used for any image further down the page.
   */
  scrollTrigger?: boolean;
}

/**
 * Clip-path wipe reveal for editorial imagery (Design System §10/§11).
 * Wraps next/image so the mask animates the container, not the image
 * itself — keeps the underlying <img> crisp with no transform blur.
 */
export function ImageReveal({
  containerClassName = "",
  imageClassName = "",
  delay = 0,
  scrollTrigger = false,
  ...imageProps
}: ImageRevealProps) {
  const clip = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    visible: { clipPath: "inset(0% 0% 0% 0%)" },
  };
//   const clip = {
//   hidden: {
//     clipPath: "inset(0 0 100% 0)",
//   },
//   visible: {
//     clipPath: "inset(0 0 0 0)",
//   },
// };

  const triggerProps = scrollTrigger
    ? {
        initial: clip.hidden,
        whileInView: clip.visible,
        viewport: { once: true},
      }
    : {
        initial: clip.hidden,
        animate: clip.visible,
      };

  return (
    <motion.div
      className={`relative overflow-hidden ${containerClassName}`}
      {...triggerProps}
      transition={{ duration: duration.reveal, ease, delay }}
    >
      <Image {...imageProps}  alt={imageProps.alt ?? ""} className={`object-cover object-top ${imageClassName}`} />
    </motion.div>
  );
}
