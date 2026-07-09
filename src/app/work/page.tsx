import type { Metadata } from "next";
import { ProjectStory } from "@/components/shared/ProjectStory";
import { Reveal } from "@/components/shared/Reveal";
import { projects } from "@/lib/data/projects";
import { site } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Selected Work",
  description: `Case studies of products designed and built by ${site.name}.`,
  alternates: { canonical: "/work" },
};

/**
 * /work — the full list of projects as its own page, reusing the same
 * ProjectStory component as the home page's Selected Work section so
 * both stay visually identical.
 */
export default function WorkPage() {
  return (
    <main className="w-full bg-bg pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <Reveal className="max-w-[640px]">
          <h1 className="font-heading text-[44px] font-medium leading-[1.05] tracking-[-0.02em] text-text-primary lg:text-[64px]">
            Selected Work
          </h1>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            A closer look at products I&apos;ve designed and engineered — each
            one chosen to show how it solves a real problem, end to end.
          </p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24 lg:mt-28 lg:gap-32">
          {projects.map((project, index) => (
            <ProjectStory
              key={project.name}
              project={project}
              index={index}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
