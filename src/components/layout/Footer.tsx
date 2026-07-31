import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/constants/nav";
import { site } from "@/lib/constants/site";
import { Reveal } from "@/components/shared/Reveal";

const FOOTER_LINKS = [
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "GitHub", href: site.github, external: true },
  { label: "Resume", href: "/resume.pdf", external: true },
];
export function Footer() {
  return (
    <footer className="border-t border-border bg-transparent">
  <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8">

    <Reveal>

      {/* Top Row */}
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">

        {/* Left */}
        <div>
          <h3 className="font-heading text-[25px] font-medium tracking-[-0.02em] text-text-primary">
            Let's keep in touch.
          </h3>

          <p className="mt-5 max-w-[34ch] text-[16px] leading-[1.7] text-text-secondary">
            Available for remote opportunities.
            <br />
            Currently based in Pakistan.
            <br />
            Working worldwide.
          </p>
        </div>

        {/* Right */}
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-10 gap-y-3 mt-10"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="group relative text-[15px] text-text-secondary transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}

              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-0 bg-text-primary transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

      </div>

      {/* Bottom Footer */}
      <div className="mt-16 border-t border-border pt-8">

        <div className="flex flex-col gap-3 text-[13px] text-text-tertiary lg:flex-row lg:items-center lg:justify-between">

          <span>Maheen Zuhra.</span>

          <span>
            © {new Date().getFullYear()}  All rights reserved.
          </span>

        </div>

      </div>

    </Reveal>

  </div>
</footer>
  );
}

// import { Reveal } from "@/components/shared/Reveal";
// import { site } from "@/lib/constants/site";

// const FOOTER_LINKS = [
//   { label: "LinkedIn", href: site.linkedin, external: true },
//   { label: "GitHub", href: site.github, external: true },
//   { label: "Resume", href: "/resume.pdf", external: true },
// ];

// export function Footer() {
//   return (
//     <footer className="border-t border-border">
//       <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-24">
//         <Reveal>
//           {/* Social Links */}
//           <nav
//             aria-label="Footer"
//             className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5"
//           >
//             {FOOTER_LINKS.map((link) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 target={link.external ? "_blank" : undefined}
//                 rel={link.external ? "noopener noreferrer" : undefined}
//                 className="group relative text-[15px] font-medium text-text-secondary transition-colors duration-200 hover:text-text-primary"
//               >
//                 {link.label}

//                 <span
//                   aria-hidden="true"
//                   className="absolute -bottom-1 left-0 h-px w-0 bg-text-primary transition-all duration-300 ease-out group-hover:w-full"
//                 />
//               </a>
//             ))}
//           </nav>

//           {/* Divider */}
//           <div className="my-14 h-px bg-border" />

//           {/* Footer Bottom */}
//           <div className="flex flex-col items-center gap-4 text-center">
//             <p className="font-heading text-[18px] tracking-[-0.02em] text-text-primary">
//               Thanks for stopping by.
//             </p>

//             <p className="max-w-[42ch] text-[15px] leading-[1.7] text-text-secondary">
//               Whether you're hiring, building a product, or just want to
//               connect, my inbox is always open.
//             </p>

//             <div className="mt-6 flex flex-col items-center gap-2 text-[13px] text-text-tertiary">
//               <span>
//                 © {new Date().getFullYear()} {site.name}
//               </span>

//               <span>Designed & Developed by Maheen Zuhra.</span>
//             </div>
//           </div>
//         </Reveal>
//       </div>
//     </footer>
//   );
// }
