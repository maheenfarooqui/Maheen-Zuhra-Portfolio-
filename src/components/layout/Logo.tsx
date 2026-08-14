"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function Logo() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/"
      className="inline-flex items-center overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex h-10 items-center">
        {/* Name */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{
                x: -40,
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: -20,
                opacity: 0,
              }}
              transition={{
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-0 whitespace-nowrap font-heading text-[18px] font-medium tracking-[-0.02em] text-text-primary"
            >
              Maheen Zuhra
            </motion.span>
          )}
        </AnimatePresence>

        {/* Logo */}
        <motion.div
          animate={
            hovered
              ? {
                  x: 125,
                  opacity: 0,
                }
              : {
                  x: 0,
                  opacity: 1,
                }
          }
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10"
        >
         <Image 
  src="/images/logo.png" 
  alt="Maheen Zuhra" 
  width={122} 
  height={33} 
  priority
  className="h-auto w-[90px] md:w-[122px]"
/>
        </motion.div>
      </div>
    </Link>
  );
}



