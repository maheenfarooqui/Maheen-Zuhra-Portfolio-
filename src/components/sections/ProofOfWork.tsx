import { Reveal } from "@/components/shared/Reveal";
import { EvidenceCard } from "@/components/shared/EvidenceCard";
import { evidenceItems } from "@/lib/data/evidence";

/**
 * Proof of Work — Design System compliant.
 *
 * A balanced 2-column grid of six evidence blocks (2 columns on both
 * desktop and tablet, 1 on mobile — no left/right content split here).
 * No fabricated stats, client names, or logos: every block is a
 * placeholder for real, replaceable evidence of active building.
 */
export function ProofOfWork() {
  return (
    <section id="proof-of-work" aria-label="Proof of work" className="w-full bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Proof of Work
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Great work shows up in consistent building, learning, and
            shipping — not in exaggerated claims.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-20 lg:gap-8">
          {evidenceItems.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 0.08}>
              <EvidenceCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
