"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/shared/Reveal";
import { ProcessStepItem } from "@/components/shared/ProcessStepItem";
import { processSteps } from "@/lib/data/process";

/**
 * How I Build — Design System compliant.
 *
 * A premium vertical timeline, not a crowded card list. A thin gray
 * track runs the length of the section; a white progress line grows
 * over it tied to scroll position (useScroll + useSpring for a smooth,
 * non-snappy fill). Each step fades up independently as it enters view.
 * No tech names, no percentages, no experience years — process only.
 */
export function DevelopmentProcess() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.2,
  });

  return (
    <section id="process" aria-label="Development process" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            How I Build
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
           Good products are not built by following a checklist. They come from asking the right questions, making thoughtful decisions, and refining every detail from idea to launch.
          </p>
        </Reveal>

        <div className="relative mt-20 lg:mt-28">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-border lg:left-1/2"
          />
          {/* Progress fill, grows with scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute left-6 top-0 h-full w-px origin-top -translate-x-1/2 bg-text-primary lg:left-1/2"
          />

          <ol ref={containerRef} className="flex flex-col gap-20 lg:gap-28">
            {processSteps.map((step, index) => (
              <ProcessStepItem key={step.title} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
