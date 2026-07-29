// import Link from "next/link";
// import { ImageReveal } from "@/components/shared/ImageReveal";
// import { Reveal } from "@/components/shared/Reveal";
// import { Button } from "@/components/shared/Button";
// import type { Project } from "@/lib/data/projects";

// interface ProjectStoryProps {
//   project: Project;
//   index: number;
//   /** true = content sits on the left, image on the right (desktop only). */
//   reversed: boolean;
// }

// export function ProjectStory({ project, index, reversed }: ProjectStoryProps) {
//   const number = String(index + 1).padStart(2, "0");

//   return (
//     <article className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
//       {/* Image — always first in source order, so mobile shows image before content */}
//       <div
//         className={`lg:col-span-7 ${
//           reversed ? "lg:order-2" : "lg:order-1"
//         }`}
//       >
//         <Link
//           href={`/work/${project.slug}`}
//           className="relative block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
//           aria-label={`View ${project.name} case study`}
//         >
//           <div className="overflow-hidden rounded-t-xl border border-border-strong bg-bg-elevated p-2 transition-colors duration-300 group-hover:border-text-tertiary lg:p-3">
//             <ImageReveal
//               src={project.image}
//               alt={project.alt}
//               fill
//               scrollTrigger
//               sizes="(min-width: 1024px) 55vw, 90vw"
//               containerClassName="aspect-[16/10] w-full rounded-md"
//               imageClassName="grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
//             />
//           </div>
//           {/* Laptop base */}
//           <div className="mx-auto h-2.5 w-[94%] rounded-b-xl border-x border-b border-border-strong bg-bg-elevated" />
//           <div className="mx-auto h-1 w-[36%] rounded-b-md bg-border-strong" />
//         </Link>
//       </div>

//       {/* Content */}
//       <div
//         className={`lg:col-span-5 ${
//           reversed ? "lg:order-1" : "lg:order-2"
//         }`}
//       >
//         <Reveal>
//           <span className="font-heading text-[56px] font-medium leading-none text-text-tertiary/30 lg:text-[72px]">
//             {number}
//           </span>

//           <h3 className="mt-4 font-heading text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-text-primary transition-transform duration-300 ease-out group-hover:translate-x-1 lg:text-[32px]">
//             <Link
//               href={`/work/${project.slug}`}
//               className="focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
//             >
//               {project.name}
//             </Link>
//           </h3>

//           <p className="mt-3 text-[16px] leading-[1.6] text-text-secondary">
//             {project.summary}
//           </p>

//           <dl className="mt-8 space-y-6">
//             <div>
//               <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
//                 Problem
//               </dt>
//               <dd className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-text-secondary">
//                 {project.problem}
//               </dd>
//             </div>
//             <div>
//               <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
//                 Solution
//               </dt>
//               <dd className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-text-secondary">
//                 {project.solution}
//               </dd>
//             </div>
//             <div>
//               <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
//                 Result
//               </dt>
//               <dd className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-text-secondary">
//                 {project.result}
//               </dd>
//             </div>
//             <div className="mt-10">
//   <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
//     What I Learned
//   </span>

//   <ul className="mt-4 space-y-3">
//     {project.learning.map((item) => (
//       <li
//         key={item}
//         className="flex items-start gap-3 text-[15px] leading-[1.6] text-text-secondary"
//       >
//         <span className="mt-2 h-1.5 w-1.5 rounded-full bg-text-primary" />
//         {item}
//       </li>
//     ))}
//   </ul>
// </div>
//           </dl>

//           <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Technology used in ${project.name}`}>
//             {project.tech.map((tech) => (
//               <li
//                 key={tech}
//                 className="rounded-full border border-border px-4 py-1.5 text-[13px] text-text-secondary"
//               >
//                 {tech}
//               </li>
//             ))}
//           </ul>

//           <div className="mt-8 flex flex-col gap-4 sm:flex-row">
//             <Button href={project.liveUrl} variant="primary" external>
//               Live Demo
//             </Button>
//             <Button href={project.githubUrl} variant="secondary" external>
//               GitHub Repository
//             </Button>
//           </div>
//         </Reveal>
//       </div>
//     </article>
//   );
// }

import Link from "next/link";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import type { Project } from "@/lib/data/projects";

interface ProjectStoryProps {
  project: Project;
  index: number;
}

/**
 * Full-width image on top, then a two-column layout below it: the
 * project identity (number, name, summary, buttons) sits in a sticky
 * left column, while Problem / Solution / Result / Engineering
 * Insights / Technology scroll past it on the right.
 */
export function ProjectStory({ project, index }: ProjectStoryProps) {
  const number = String(index + 1).padStart(2, "0");
  console.log(project.image);
  return (
    <article className="group">
      {/* Large project image, full width */}
      <Link
        href={`/work/${project.slug}`}
        className="relative block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
        aria-label={`View ${project.name} case study`}
      >
        <div className="overflow-hidden rounded-t-xl border border-border-strong bg-bg-elevated p-2 transition-colors duration-300 group-hover:border-text-tertiary lg:p-3">
          <ImageReveal
            src={project.image}
            alt={project.alt}
            fill
            scrollTrigger
            sizes="90vw"
            containerClassName="aspect-[21/9] w-full rounded-md"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        {/* Laptop base */}
        <div className="mx-auto h-2.5 w-[94%] rounded-b-xl border-x border-b border-border-strong bg-bg-elevated" />
        <div className="mx-auto h-1 w-[36%] rounded-b-md bg-border-strong" />
      </Link>

      {/* Identity (sticky left) + details (scrolling right) */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <span className="font-heading text-[56px] font-medium leading-none text-text-tertiary/30 lg:text-[72px]">
              {number}
            </span>

            <h3 className="mt-4 font-heading text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-text-primary transition-transform duration-300 ease-out group-hover:translate-x-1 lg:text-[32px]">
              <Link
                href={`/work/${project.slug}`}
                className="focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
              >
                {project.name}
              </Link>
            </h3>

            <p className="mt-3 max-w-[42ch] text-[16px] leading-[1.6] text-text-secondary">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={project.liveUrl} variant="primary" external>
                Live Demo
              </Button>
              <Button href={project.githubUrl} variant="secondary" external>
                GitHub Repository
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <dl className="space-y-6">
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Problem
                </dt>
                <dd className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-text-secondary">
                  {project.problem}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Solution
                </dt>
                <dd className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-text-secondary">
                  {project.solution}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Result
                </dt>
                <dd className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-text-secondary">
                  {project.result}
                </dd>
              </div>

              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Engineering Insights
                </dt>
                <dd className="mt-4">
                  <ul className="space-y-3">
                    {project.learning.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-text-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-text-primary"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Technology
                </dt>
                <dd className="mt-4">
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label={`Technology used in ${project.name}`}
                  >
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-4 py-1.5 text-[13px] text-text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
