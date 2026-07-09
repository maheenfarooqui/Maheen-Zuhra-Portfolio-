import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/shared/ImageReveal";
import type { CaseStudy } from "@/lib/data/caseStudies";

interface NextProjectNavProps {
  caseStudy: CaseStudy;
}

/**
 * Closing navigation to the next case study. A single large link
 * rather than a card grid — the whole row is hoverable, name nudges
 * right, thumbnail scales slightly, nothing else moves.
 */
export function NextProjectNav({ caseStudy }: NextProjectNavProps) {
  return (
    <section aria-label="Next project" className="w-full border-t border-border bg-bg">
      <Link
        href={`/work/${caseStudy.slug}`}
        className="group mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-10 px-6 py-16 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary lg:flex-row lg:items-center lg:px-8 lg:py-24"
      >
        <div>
          <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            Next Project
          </span>
          <div className="mt-4 flex items-center gap-4">
            <h2 className="font-heading text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-text-primary transition-transform duration-300 ease-out group-hover:translate-x-2 lg:text-[64px]">
              {caseStudy.name}
            </h2>
            <ArrowUpRight
              className="h-8 w-8 shrink-0 text-text-primary transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 lg:h-10 lg:w-10"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-lg border border-border lg:w-[320px]">
          <ImageReveal
            src={caseStudy.coverImage}
            alt={caseStudy.coverAlt}
            fill
            scrollTrigger
            sizes="(min-width: 1024px) 320px, 90vw"
            containerClassName="aspect-[4/3] w-full"
            imageClassName="grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Link>
    </section>
  );
}
