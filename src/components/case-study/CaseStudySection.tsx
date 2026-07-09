import { Reveal } from "@/components/shared/Reveal";

interface CaseStudySectionProps {
  label: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Generic wrapper used for every stop on the case study page (Overview,
 * Problem, Goals, Research, Solution, Architecture, Technology Stack,
 * Challenges, Key Learnings, Gallery, Live Demo, GitHub). A hairline
 * top border marks each new stop instead of relying on spacing alone —
 * useful on a page this long. The label renders as a real <h2> (styled
 * as a small eyebrow) so the page keeps a proper heading hierarchy.
 */
export function CaseStudySection({ label, className = "", children }: CaseStudySectionProps) {
  return (
    <section className={`w-full border-t border-border bg-bg ${className}`}>
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-20">
        <Reveal>
          <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            {label}
          </h2>
          <div className="mt-6">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}
