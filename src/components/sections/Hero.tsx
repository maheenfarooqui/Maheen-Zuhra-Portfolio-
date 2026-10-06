"use client";

import { RevealText } from "@/components/shared/RevealText";
import { FadeIn } from "@/components/shared/FadeIn";
import { BackgroundWords } from "@/components/shared/BackgroundWords";
import { Button } from "@/components/shared/Button";
import { site } from "@/lib/constants/site";

/**
 * Hero — redesigned per the "editorial magazine cover" brief.
 * Design System unchanged: same tokens, fonts, spacing scale, and
 * motion vocabulary (RevealText / FadeIn / ImageReveal, all playing
 * once). Only this section's composition changes — single centered
 * column, portrait embedded inside the name typography instead of a
 * second column.
 *
 * Animation sequence (plays once):
 * 1. Label fades       (t = 0.0s)
 * 2. Name reveals       (t = 0.2s)
 * 3. Portrait fades in  (t = 0.6s)
 * 4. Statement fades up (t = 0.8s)
 * 5. Paragraph fades up (t = 0.95s)
 * 6. Buttons fade up    (t = 1.1s)
 * 7. Scroll indicator   (t = 1.4s)
 */
export function Hero() {
  const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maheen, I found your portfolio and would love to connect.",
  )}`;
  return (
    <section
      aria-label="Introduction"
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-transparent"
    >
      <BackgroundWords />

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center px-6 text-center mt-10">
        <FadeIn delay={0}>
          <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            Website Developer for Small Businesses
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
            I build websites that bring customers to your business
          </p>
        </FadeIn>

        <FadeIn delay={0.95}>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.7] text-text-secondary">
            Fast, mobile-friendly websites and online stores for clinics,
            restaurants, shops, and small businesses. Your customers can call or
            WhatsApp you in one tap
          </p>
        </FadeIn>

        <FadeIn delay={1.1}>
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:mt-12">
            <Button href={whatsappHref} variant="primary" external>
              Chat on WhatsApp
            </Button>
            <Button href="#work" variant="secondary" data-cursor="button">
              See My Work
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
