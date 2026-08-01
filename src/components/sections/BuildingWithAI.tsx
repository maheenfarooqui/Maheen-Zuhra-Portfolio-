import { Reveal } from "@/components/shared/Reveal";
import { CapabilityCard } from "@/components/shared/CapabilityCard";
import { capabilities } from "@/lib/data/capabilities";

/**
 * Building with AI — Design System compliant.
 *
 * Same 5/7 editorial split as "How I Think": left is a short, timeless
 * philosophy (AI as a tool, not the product); right is six minimal
 * capability cards, framed by outcome rather than by tool name — no
 * vendor or API mentions, so this stays accurate as AI tools change.
 */
export function BuildingWithAI() {
  return (
    <section id="ai" aria-label="Building with AI" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
           Preparing for AI-Native Products
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
           AI is becoming part of modern digital products. My focus is learning how to integrate it thoughtfully into user experiences—solving real problems instead of adding unnecessary complexity.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left — philosophy, typography-led */}
          <div className="lg:col-span-5">
            <Reveal className="space-y-10 lg:sticky lg:top-32">
              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                  AI Should Earn Its Place
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                 AI is not a feature to add for attention—it is a capability to use with purpose. I believe it should only become part of a product when it genuinely improves the experience, reduces friction, or helps users accomplish something more effectively.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-[22px] font-medium leading-[1.2] text-text-primary">
                 The Product Comes First
                </h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
                 Every technical decision starts with the same question: does this make the product better for the people using it? If AI does not create meaningful value, it does not belong in the solution.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — six capability cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <Reveal key={capability.title} delay={index * 0.08}>
                  <CapabilityCard capability={capability} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
