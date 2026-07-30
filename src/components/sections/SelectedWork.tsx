// import { Reveal } from "@/components/shared/Reveal";
// import { ProjectStory } from "@/components/shared/ProjectStory";
// import { projects } from "@/lib/data/projects";

// /**
//  * Selected Work — Design System compliant.
//  *
//  * Editorial "case study" layout rather than a card grid: each project
//  * gets a full row, alternating image/content sides on desktop, image
//  * always first on mobile. Every row fades up once as it enters the
//  * viewport (Reveal), and its image reveals via clip-path wipe
//  * (ImageReveal, scrollTrigger). No carousel, no filters, no stats.
//  */
// export function SelectedWork() {
//   return (
//     <section id="work" aria-label="Selected work" className="w-full bg-bg">
//       <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
//         <Reveal className="max-w-[640px]">
//           <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
//             Selected Work
//           </h2>
//           <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
//             A closer look at products I&apos;ve designed and engineered — each
//             one chosen to show how it solves a real problem, end to end.
//           </p>
//         </Reveal>

//         <div className="mt-20 flex flex-col gap-24 lg:mt-28 lg:gap-32">
//           {projects.map((project, index) => (
//             <ProjectStory
//               key={project.name}
//               project={project}
//               index={index}
//               reversed={index % 2 === 1}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }









import { Reveal } from "@/components/shared/Reveal";
import { ProjectStory } from "@/components/shared/ProjectStory";
import { projects } from "@/lib/data/projects";

/**
 * Selected Work — Design System compliant.
 *
 * Editorial "case study" layout rather than a card grid: each project
 * gets a full-width image up top, then a sticky identity column next
 * to scrolling Problem/Solution/Result/Engineering Insights/Technology
 * details (see ProjectStory). Every row fades up once as it enters the
 * viewport (Reveal), and its image reveals via clip-path wipe
 * (ImageReveal, scrollTrigger). No carousel, no filters, no stats.
 */
export function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work" className="w-full bg-transparent">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Selected Work
          </h2>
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
