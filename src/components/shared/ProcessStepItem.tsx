import { Reveal } from "@/components/shared/Reveal";

 import type { ProcessStep as ProcessStepType } from "@/lib/data/howItWorks";

interface ProcessStepProps {
  step: ProcessStepType;
  index: number;
}

/**
 * One row of the vertical timeline. Alternates which column the content
 * sits in on desktop (marker + line stay centered); on mobile everything
 * collapses to a single left-aligned column, indented past the marker.
 */
export function ProcessStepItem({ step, index }: ProcessStepProps) {
  const isEven = index % 2 === 0;
  const number = String(index + 1).padStart(2, "0");

  return (
    <li className="relative pl-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
      {/* Marker dot, sits on the timeline track */}
      <span
        aria-hidden="true"
        className="absolute left-6 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-text-primary lg:left-1/2"
      />

      <div
        className={
          isEven ? "lg:col-start-1 lg:pr-12" : "lg:col-start-2 lg:pl-12"
        }
      >
        <Reveal>
          <span className="font-heading text-[56px] font-medium leading-none text-text-tertiary/30 lg:text-[64px]">
            {number}
          </span>
          <h3 className="mt-4 font-heading text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[28px]">
            {step.title}
          </h3>
          <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.7] text-text-secondary">
            {step.description}
          </p>
        </Reveal>
      </div>
    </li>
  );
}
