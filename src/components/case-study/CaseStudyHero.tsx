import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RevealText } from "@/components/shared/RevealText";
import { FadeIn } from "@/components/shared/FadeIn";
import { ImageReveal } from "@/components/shared/ImageReveal";
import type { CaseStudy } from "@/lib/data/caseStudies";

interface CaseStudyHeroProps {
  caseStudy: CaseStudy;
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  return (
    <header className="w-full bg-bg pb-16 pt-32 lg:pb-20 lg:pt-40">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <FadeIn y={8}>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary transition-colors duration-150 ease-out hover:text-text-secondary"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            Back to Work
          </Link>
        </FadeIn>

        <RevealText
          as="h1"
          lines={[caseStudy.name]}
          delay={0.15}
          className="mt-8 font-heading text-[48px] font-medium leading-[1.05] tracking-[-0.02em] text-text-primary sm:text-[72px] lg:text-[96px]"
        />

        <FadeIn delay={0.5}>
          <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.6] text-text-secondary lg:text-[20px]">
            {caseStudy.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.65}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] uppercase tracking-[0.08em] text-text-tertiary">
            <span>{caseStudy.role}</span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span>{caseStudy.timeline}</span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span>{caseStudy.category}</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.8} className="mt-16 lg:mt-20">
          <ImageReveal
            src={caseStudy.coverImage}
            alt={caseStudy.coverAlt}
            fill
            priority
            sizes="(min-width: 1024px) 1280px, 100vw"
            containerClassName="aspect-[16/9] w-full rounded-lg border border-border lg:aspect-[21/9]"
            imageClassName="grayscale"
            delay={0.2}
          />
        </FadeIn>
      </div>
    </header>
  );
}
