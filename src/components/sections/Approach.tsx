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
    <section id="approach" aria-label="How I think" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Building Philosophy
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            The best products don&apos;t begin with code. They begin with clarity. I focus on understanding the problem, simplifying decisions, and building solutions that people can actually use.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left — philosophy, typography-led */}
          <div className="lg:col-span-5">
            <Reveal className="space-y-10 lg:sticky lg:top-32">
              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                 Good Design Disappears...
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                 The best interfaces rarely draw attention to themselves. They quietly guide people toward the next action, reducing friction instead of adding decoration.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  Engineering Mindset
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                  Readable code scales better than clever code. I value simplicity, consistency, and systems that other developers can understand without unnecessary complexity.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  Approach to Problem Solving
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                  Before choosing a framework or writing code, I try to understand who the product serves, what problem it solves, and what success actually looks like. Technology supports the solution but it shouldn&apos;t define it.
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
