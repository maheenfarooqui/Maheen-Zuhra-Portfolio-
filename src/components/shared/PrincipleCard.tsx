import type { Principle } from "@/lib/data/principles";

interface PrincipleCardProps {
  principle: Principle;
}

/**
 * Minimal principle card — thin border, large heading, short
 * description. No icons, no color, no gradients (Design System §9).
 */
export function PrincipleCard({ principle }: PrincipleCardProps) {
  return (
    <div className="h-full rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
      <h3 className="font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[24px]">
        {principle.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
        {principle.description}
      </p>
    </div>
  );
}
