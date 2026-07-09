import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/constants/nav";
import { site } from "@/lib/constants/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[32px]">
              Let&apos;s build something worth shipping.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-2 text-[16px] text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary"
            >
              {site.email}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
              Menu
            </span>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
              Elsewhere
            </span>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-[13px] text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Designed and built from scratch.</span>
        </div>
      </div>
    </footer>
  );
}
