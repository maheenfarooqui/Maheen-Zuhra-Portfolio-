import { Reveal } from "@/components/shared/Reveal";
import { SkillCard } from "@/components/shared/SkillCard";
import { skill } from "@/lib/data/skill";

export function About() {
  return (
    <section
      id="about"
      aria-label="Services"
      className="w-full bg-transparent"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left — sticky heading + paragraph */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="max-w-[640px]">
                <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
                  Who Am I
                </h2>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                  I&apos;m Maheen, a full-stack developer from Karachi,
                  Pakistan. I build web apps, dashboards and online stores with
                  the MERN stack and Next.js, and I use AI tools to speed up
                  development without cutting quality.
                </p>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                   My projects include a full-stack e-commerce store, a
                  role-based inventory system and a clinic appointment
                  platform, each with secure login, clean data models and
                  responsive design.
                </p>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                  I&apos;m open to remote full-stack roles and freelance
                  projects.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right — service cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {skill.map((skill, index) => (
                <Reveal key={skill.title} delay={index * 0.08}>
                  <SkillCard skill={skill} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
