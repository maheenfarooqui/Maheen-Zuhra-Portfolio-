import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudy, getNextCaseStudy, caseStudySlugs } from "@/lib/data/caseStudies";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { OverviewMeta } from "@/components/case-study/OverviewMeta";
import { DividerList } from "@/components/case-study/DividerList";
import { CaseStudyGallery } from "@/components/case-study/CaseStudyGallery";
import { NextProjectNav } from "@/components/case-study/NextProjectNav";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";

interface CaseStudyPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const caseStudy = getCaseStudy(params.slug);
  if (!caseStudy) return {};

  const title = `${caseStudy.name} — Case Study`;

  return {
    title,
    description: caseStudy.tagline,
    openGraph: {
      title,
      description: caseStudy.tagline,
      images: [{ url: caseStudy.coverImage }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: caseStudy.tagline,
      images: [caseStudy.coverImage],
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = getCaseStudy(params.slug);
  if (!caseStudy) {
    notFound();
  }

  const nextCaseStudy = getNextCaseStudy(params.slug);

  return (
    <main className="w-full bg-bg">
      <CaseStudyHero caseStudy={caseStudy} />

      <CaseStudySection label="Overview">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <p className="max-w-[65ch] text-[18px] leading-[1.7] text-text-secondary lg:col-span-7 lg:text-[20px]">
            {caseStudy.overview}
          </p>
          <div className="lg:col-span-5">
            <OverviewMeta caseStudy={caseStudy} />
          </div>
        </div>
      </CaseStudySection>

      <CaseStudySection label="Problem">
        <p className="max-w-[65ch] font-heading text-[22px] font-medium leading-[1.5] tracking-[-0.005em] text-text-primary lg:text-[26px]">
          {caseStudy.problem}
        </p>
      </CaseStudySection>

      <CaseStudySection label="Goals">
        <ul className="max-w-[65ch] space-y-4">
          {caseStudy.goals.map((goal) => (
            <li key={goal} className="flex gap-4 text-[16px] leading-[1.7] text-text-secondary">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-text-tertiary"
              />
              {goal}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection label="Research">
        <p className="max-w-[65ch] text-[16px] leading-[1.7] text-text-secondary">
          {caseStudy.research.text}
        </p>
        {caseStudy.research.image && (
          <ImageReveal
            src={caseStudy.research.image}
            alt={caseStudy.research.alt ?? ""}
            fill
            scrollTrigger
            sizes="(min-width: 1024px) 860px, 90vw"
            containerClassName="mt-8 aspect-[16/9] w-full max-w-[860px] rounded-lg border border-border"
            imageClassName="grayscale"
          />
        )}
      </CaseStudySection>

      <CaseStudySection label="Solution">
        <p className="max-w-[65ch] text-[16px] leading-[1.7] text-text-secondary">
          {caseStudy.solution.text}
        </p>
        {caseStudy.solution.image && (
          <ImageReveal
            src={caseStudy.solution.image}
            alt={caseStudy.solution.alt ?? ""}
            fill
            scrollTrigger
            sizes="(min-width: 1024px) 860px, 90vw"
            containerClassName="mt-8 aspect-[16/9] w-full max-w-[860px] rounded-lg border border-border"
            imageClassName="grayscale"
          />
        )}
      </CaseStudySection>

      <CaseStudySection label="Architecture">
        <p className="max-w-[65ch] text-[16px] leading-[1.7] text-text-secondary">
          {caseStudy.architecture.text}
        </p>
        {caseStudy.architecture.image && (
          <ImageReveal
            src={caseStudy.architecture.image}
            alt={caseStudy.architecture.alt ?? ""}
            fill
            scrollTrigger
            sizes="(min-width: 1024px) 860px, 90vw"
            containerClassName="mt-8 aspect-[16/9] w-full max-w-[860px] rounded-lg border border-border"
            imageClassName="grayscale"
          />
        )}
      </CaseStudySection>

      <CaseStudySection label="Technology Stack">
        <ul className="flex flex-wrap gap-2" aria-label={`Technology used in ${caseStudy.name}`}>
          {caseStudy.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-4 py-1.5 text-[13px] text-text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection label="Challenges">
        <DividerList items={caseStudy.challenges} />
      </CaseStudySection>

      <CaseStudySection label="Key Learnings">
        <DividerList items={caseStudy.learnings} />
      </CaseStudySection>

      <CaseStudySection label="Gallery">
        <CaseStudyGallery images={caseStudy.gallery} />
      </CaseStudySection>

      <CaseStudySection label="Live Demo">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-[52ch] text-[16px] leading-[1.7] text-text-secondary">
            See {caseStudy.name} running in production.
          </p>
          <Button href={caseStudy.liveUrl} variant="primary" external>
            View Live Demo
          </Button>
        </div>
      </CaseStudySection>

      <CaseStudySection label="GitHub">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-[52ch] text-[16px] leading-[1.7] text-text-secondary">
            Browse the source code and commit history.
          </p>
          <Button href={caseStudy.githubUrl} variant="secondary" external>
            View GitHub Repository
          </Button>
        </div>
      </CaseStudySection>

      {nextCaseStudy && <NextProjectNav caseStudy={nextCaseStudy} />}
    </main>
  );
}
