"use client";

import { RevealText } from "@/components/shared/RevealText";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/shared/Button";


export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-transparent pt-20"
    >

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center px-6 text-center mt-10">
        <FadeIn delay={0}>
  <span className="inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
  <span
    aria-hidden="true"
    className="h-[7px] w-[7px] shrink-0 rounded-full bg-accent"
  />
  Open to remote roles & freelance projects
</span>
        </FadeIn>

        <div className="mt-6 flex flex-col items-center lg:mt-8">
          <h1 className="flex flex-col items-center">
            <RevealText
              as="span"
              lines={["MAHEEN ZUHRA"]}
              delay={0.2}
              className="font-heading text-[52px] font-medium leading-[0.95] tracking-[-0.02em] text-text-primary sm:text-[80px] lg:text-[100px]"
            />
          </h1>
        </div>

        <FadeIn delay={0.8} y={16}>
          <p className="mt-10 max-w-[36ch] font-heading text-[22px] font-medium leading-[1.35] tracking-[-0.01em] text-text-primary sm:text-[26px] lg:mt-8 lg:text-[28px]">
            Full-Stack Developer | AI-Accelerated Development for Faster Delivery
          </p>
        </FadeIn>

        <FadeIn delay={0.95}>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.7] text-text-secondary">
            I help founders and small brands launch e-commerce stores, dashboards and MVPs. I use AI tools to speed up delivery without cutting quality. Open to remote full-stack roles and freelance projects.
          </p>
        </FadeIn>

        <FadeIn delay={1.1}>
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:mt-12">
            
            <Button href="#work" variant="primary" data-cursor="button">
              See My Work
            </Button>
            <Button href="/Maheen-Zuhra-Resume.pdf" variant="secondary" external>
              View Resume
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
