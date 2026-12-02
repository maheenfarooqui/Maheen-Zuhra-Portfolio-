import { site } from "@/lib/constants/site";
import { Reveal } from "@/components/shared/Reveal";

const FOOTER_LINKS = [
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "GitHub", href: site.github, external: true },
  { label: "Resume", href: "/Maheen-Zuhra-Resume.pdf", external: true },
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
            Let&apos;s keep in touch
          </h3>

          <p className="mt-5 max-w-[34ch] text-[16px] leading-[1.7] text-text-secondary">
            Open to remote full-stack roles &amp;freelance projects
            <br />
          Based in Pakistan
            <br />
            Working worldwide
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

          <span>Maheen Zuhra</span>

          <span>
            © {new Date().getFullYear()} All rights reserved.
          </span>

        </div>

      </div>

    </Reveal>

  </div>
</footer>
  );
}