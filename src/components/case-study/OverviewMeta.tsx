import type { CaseStudy } from "@/lib/data/caseStudies";

interface OverviewMetaProps {
  caseStudy: CaseStudy;
}

const rows: { label: string; key: "role" | "timeline" | "platform" | "category" }[] = [
  { label: "Role", key: "role" },
  { label: "Timeline", key: "timeline" },
  { label: "Platform", key: "platform" },
  { label: "Category", key: "category" },
];

/**
 * Compact meta list used beside the Overview paragraph. Stacks with a
 * left border on desktop (reads as a sidebar), becomes a 2/4-column
 * grid with a top border on smaller screens.
 */
export function OverviewMeta({ caseStudy }: OverviewMetaProps) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 sm:grid-cols-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      {rows.map(({ label, key }) => (
        <div key={label}>
          <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            {label}
          </dt>
          <dd className="mt-2 text-[16px] text-text-primary">{caseStudy[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
