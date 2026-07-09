import { Reveal } from "@/components/shared/Reveal";
import { PrincipleCard } from "@/components/shared/PrincipleCard";
import { focusAreas } from "@/lib/data/focusAreas";

/**
 * What's Next — Design System compliant.
 *
 * Same 5/7 editorial split as the other principle-style sections: left
 * is a short vision statement (direction, not a roadmap or course
 * list); right is six focus cards, reusing PrincipleCard as-is.
 * No percentages, no certificates, no tool inventory — direction only.
 */
export function WhatsNext() {
  return (
    <section id="whats-next" aria-label="What's next" className="w-full bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            What&apos;s Next
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Great engineers never stop refining their craft — the goal is
            always a better product, not just another tool.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left — vision statement */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <p className="max-w-[20ch] font-heading text-[30px] font-medium leading-[1.25] tracking-[-0.015em] text-text-primary lg:text-[34px]">
                The craft doesn't stop at shipping — it keeps getting
                sharper with every product built.
              </p>
              <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.7] text-text-secondary">
                These are the directions worth exploring next, not a list
                of things to check off.
              </p>
            </Reveal>
          </div>

          {/* Right — six focus cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {focusAreas.map((focus, index) => (
                <Reveal key={focus.title} delay={index * 0.08}>
                  <PrincipleCard principle={focus} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
