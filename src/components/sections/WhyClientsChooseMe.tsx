import { Reveal } from "@/components/shared/Reveal";
import { PrincipleCard } from "@/components/shared/PrincipleCard";
import { benefits } from "@/lib/data/benefits";

/**
 * Why Clients Choose Me — Design System compliant.
 *
 * Same 5/7 editorial split as How I Think and Building with AI: left is
 * a single large, confident statement rather than marketing copy; right
 * is six minimal benefit cards. Reuses PrincipleCard as-is — same shape
 * (title + description), so no new card component was needed.
 * No testimonials, logos, stats, or ratings — reliability only.
 */
export function WhyClientsChooseMe() {
  return (
    <section id="why-me" aria-label="Why clients choose me" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
          What It&apos;s Like to Work With Me
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Good products are built through clear communication, thoughtful decisions, and consistent execution. That is the standard I aim to bring to every project.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left — one large, confident statement */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <p className="max-w-[20ch] font-heading text-[25px] font-medium leading-[1.25] tracking-[-0.015em] text-text-primary lg:text-[34px]">
                Writing code is only part of the job. Communicating clearly, understanding requirements, meeting expectations, and paying attention to the small details are what turn a project into a successful collaboration.
              </p>
              {/* <p className="mt-6 max-w-[42ch] text-[25px] leading-[1.7] text-text-secondary">
               Writing code is only part of the job. Communicating clearly, understanding requirements, meeting expectations, and paying attention to the small details are what turn a project into a successful collaboration.
              </p> */}
            </Reveal>
          </div>

          {/* Right — six benefit cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 0.08}>
                  <PrincipleCard principle={benefit} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
