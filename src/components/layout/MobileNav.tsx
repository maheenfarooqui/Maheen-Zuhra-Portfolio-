"use client";
import { ArrowRight } from "lucide-react";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/constants/nav";
import { Button } from "@/components/shared/Button";
import { ease, duration } from "@/lib/motion/variants";
import { site } from "@/lib/constants/site";

export function MobileNav() {
  const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maheen, I found your portfolio and would love to connect.",
  )}`;
  const [open, setOpen] = useState(false);
  // CHANGE 2: Menu open hone par background/page ki scrolling lock hogi
  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      // Menu close hone par scrolling wapas enable
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";

      // User ko wahi scroll position par rakho
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      {/* Mobile Menu Button */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="group flex h-10 w-10 items-center justify-center text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
      >
        {/* Custom Menu Icon */}
        <span className="relative flex h-6 w-8 items-center justify-center">
          {/* Top / First Line */}
          <motion.span
            animate={{
              rotate: open ? 45 : 0,
              y: open ? 0 : -3,
              width: open ? 24 : 30,
            }}
            transition={{
              duration: 0.25,
              ease,
            }}
            className="absolute h-[1.5px] bg-text-primary"
          />

          {/* Bottom / Second Line */}
          <motion.span
            animate={{
              rotate: open ? -45 : 0,
              y: open ? 0 : 3,
              width: open ? 24 : 20,
            }}
            transition={{
              duration: 0.25,
              ease,
            }}
            className="absolute h-[1.5px] bg-text-primary"
          />
        </span>
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: duration.base,
              ease,
            }}
            className="fixed inset-x-0 top-[73px] z-40 flex flex-col bg-bg px-6 pb-10 pt-10"
          >
            {/* Navigation Links */}
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: duration.base,
                    ease,
                    delay: index * 0.06,
                  }}
                  className="overflow-hidden"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-heading text-[32px] font-medium tracking-[-0.01em] text-text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* whatsapp Button */}
           <Button
                    href={whatsappHref}
                    variant="secondary"
                    external
                    className="mt-10 w-full"
                  >
                    Start a Conversation
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
