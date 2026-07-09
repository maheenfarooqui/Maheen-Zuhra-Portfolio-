import type { CaseStudyListItem } from "@/lib/data/caseStudies";

interface DividerListProps {
  items: CaseStudyListItem[];
}

/**
 * A stacked list separated by hairline dividers — used for Challenges
 * and Key Learnings. Deliberately not cards: at this point on the page
 * a plain, editorial list reads calmer than another bordered box.
 */
export function DividerList({ items }: DividerListProps) {
  return (
    <ul className="divide-y divide-border border-t border-border">
      {items.map((item) => (
        <li key={item.title} className="grid grid-cols-1 gap-2 py-8 first:pt-0 lg:grid-cols-12 lg:gap-8">
          <h3 className="font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary lg:col-span-4">
            {item.title}
          </h3>
          <p className="max-w-[60ch] text-[16px] leading-[1.7] text-text-secondary lg:col-span-8">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
