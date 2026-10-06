




import { Reveal } from "@/components/shared/Reveal";
import { ProjectStory } from "@/components/shared/ProjectStory";
import { projects } from "@/lib/data/projects";

export function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
          My Work
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Real websites built to solve real business problems
          </p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24 lg:mt-28 lg:gap-32">
          {projects.map((project, index) => (
            <ProjectStory
              key={project.name}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
