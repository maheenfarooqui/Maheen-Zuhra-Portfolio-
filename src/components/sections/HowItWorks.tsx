"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/shared/Reveal";
import { ProcessStepItem } from "@/components/shared/ProcessStepItem";
import { howItWorksSteps } from "@/lib/data/howItWorks";

export function HowItWorks() {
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
    <section
      id="how-it-works"
      aria-label="How it works"
      className="w-full bg-transparent"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            How It Works
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
              A simple, clear process from your first message to a live website.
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
            {howItWorksSteps.map((step, index) => (
              <ProcessStepItem key={step.title} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}