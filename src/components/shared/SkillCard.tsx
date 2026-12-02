import type { Skill } from "@/lib/data/skill";

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <div className="h-full rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
      <h3 className="font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[24px]">
        {skill.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
        {skill.skills}
      </p>
    </div>
  );
}
