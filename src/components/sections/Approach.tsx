import { Reveal } from "@/components/shared/Reveal";
import { PrincipleCard } from "@/components/shared/PrincipleCard";
import { principles } from "@/lib/data/principles";

/**
 * How I Think — Design System compliant.
 *
 * Not a biography: left column holds the developer's philosophy in
 * plain, typography-led prose; right column is six minimal principle
 * cards that reveal one by one on scroll. No icons, no timeline, no
 * qualifications — mindset only.
 */
export function Approach() {
  return (
    <section id="approach" aria-label="How I think" className="w-full bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Building Philosophy
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            The best products don't begin with code. They begin with clarity. I focus on understanding the problem, simplifying decisions, and building solutions that people can actually use.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left — philosophy, typography-led */}
          <div className="lg:col-span-5">
            <Reveal className="space-y-10 lg:sticky lg:top-32">
              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  Design Philosophy
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                  Good design disappears. An interface should feel obvious in
                  hindsight — every screen earns its place by making the next
                  step clear, not by calling attention to itself.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  Engineering Mindset
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                  Code is a product too. It should be easy to read, easy to
                  change, and boring in the best sense — predictable enough
                  that the next person can trust it without asking.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  Approach to Problem Solving
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                  Every build starts with the same question: what problem is
                  this actually solving, and for whom? Tools and frameworks
                  are chosen after that answer, never before it.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — six principle cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.08}>
                  <PrincipleCard principle={principle} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
