import type { Capability } from "@/lib/data/capabilities";

interface CapabilityCardProps {
  capability: Capability;
}

/**
 * Minimal capability card — thin border, small monochrome icon (no
 * circle background), large heading, short description. Same visual
 * language as PrincipleCard, kept as a separate component since the
 * content shape differs (icon + capability, not a bare principle).
 */
export function CapabilityCard({ capability }: CapabilityCardProps) {
  const Icon = capability.icon;

  return (
    <div className="h-full rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
      <Icon className="h-5 w-5 text-text-tertiary" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="mt-5 font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary lg:text-[22px]">
        {capability.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
        {capability.description}
      </p>
    </div>
  );
}
