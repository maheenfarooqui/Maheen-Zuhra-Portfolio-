import { BehindBuildBlock } from "@/components/shared/BehindBuildBlock";
import { Reveal } from "@/components/shared/Reveal";
import { buildMoments } from "@/lib/data/behindTheBuild";

/**
 * Behind the Build — Design System compliant.
 *
 * A composed editorial spread, not a gallery, grid, or masonry: each
 * block is given a deliberate width and aspect ratio so sizes vary on
 * purpose, with generous whitespace where a row doesn't fill. Collapses
 * to a balanced 2-column grid on tablet, single column on mobile.
 */
export function BehindTheBuild() {
  return (
    <section id="behind-the-build" aria-label="Behind the build" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Behind the Build
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Every finished product begins long before the first deployment —
            in experiments, notes, and quiet iteration.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-y-20">
          {/* Row: VS Code Workspace (large) + GitHub Repository */}
          <BehindBuildBlock
            moment={buildMoments[0]}
            aspect="aspect-[16/10]"
            className="lg:col-span-7"
          />
          <BehindBuildBlock
            moment={buildMoments[1]}
            aspect="aspect-[4/3]"
            className="lg:col-span-5"
            delay={0.1}
          />

          {/* Row: Design Notes + Wireframes (large) */}
          <BehindBuildBlock
            moment={buildMoments[2]}
            aspect="aspect-[3/4]"
            className="lg:col-span-4"
          />
          <BehindBuildBlock
            moment={buildMoments[3]}
            aspect="aspect-[16/9]"
            className="lg:col-span-8"
            delay={0.1}
          />

          {/* Row: Terminal + Deployment */}
          <BehindBuildBlock
            moment={buildMoments[4]}
            aspect="aspect-square"
            className="lg:col-span-6"
          />
          <BehindBuildBlock
            moment={buildMoments[5]}
            aspect="aspect-[4/3]"
            className="lg:col-span-6"
            delay={0.1}
          />

          {/* Closing row: AI Planning, centered with whitespace either side */}
          <BehindBuildBlock
            moment={buildMoments[6]}
            aspect="aspect-[16/9]"
            className="lg:col-span-6 lg:col-start-4"
          />
        </div>
      </div>
    </section>
  );
}
