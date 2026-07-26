"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/constants/nav";
import { Button } from "@/components/shared/Button";
import { MobileNav } from "@/components/layout/MobileNav";
import { Logo } from "@/components/layout/Logo";

/**
 * Transparent at the top, blurred with a hairline border once the page
 * scrolls. Active-link indicator uses IntersectionObserver against the
 * section ids from navLinks — a no-op on pages that don't have them.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
        scrolled
          ? "border-b border-border bg-bg/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 lg:px-8">
        {/* <Link
          href="/" className="group flex items-center gap-3">
      
        {/* <Image
    src="/images/logo.png"
    alt="Maheen Zuhra Logo"
    width={90}
    height={90}
    priority
  /><span
    className="
      max-w-0
      overflow-hidden
      whitespace-nowrap
      opacity-0
      transition-all
      duration-300
      group-hover:max-w-[180px]
      group-hover:opacity-100
    
    "
  >
    Maheen Zuhra
  </span> */}

        {/* </Link> */}

    <Logo />


        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[14px] font-medium transition-colors duration-150 ease-out hover:text-text-primary ${
                activeId === link.sectionId
                  ? "text-text-primary"
                  : "text-text-secondary"
              }`}
            >
              {link.label}
              {activeId === link.sectionId && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-px w-full bg-text-primary"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            href="/resume.pdf"
            variant="secondary"
            external
            className="!w-auto !px-6 !py-2.5 !text-[14px]"
          >
            Resume
          </Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
