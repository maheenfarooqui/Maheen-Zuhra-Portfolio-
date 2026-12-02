"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import { site } from "@/lib/constants/site";
const EMAIL_BENEFITS = [
  "Remote Full-Stack Roles",
  "Freelance Projects",
  "MVP & Project Discussions",
];

const linkedinHref = "https://www.linkedin.com/in/maheen-zuhra/";

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="flex min-h-[90vh] w-full flex-col justify-center bg-transparent py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-start">
          {/* Right — intro text, sticky */}
          <div className="lg:col-span-5">
            <Reveal className="max-w-[640px] lg:sticky lg:top-32">
              <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
                Let&apos;s Build Something Together
              </h2>

              <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                Tell me about your project or the role you have in mind.
                I&apos;ll reply with a clear plan and quote, no obligation.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 px-5 py-2.5">
                <motion.span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-text-primary"
                  animate={
                    reduceMotion ? { opacity: 1 } : { opacity: [1, 0.35, 1] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 2.4,
                          ease: "easeInOut",
                          repeat: Infinity,
                        }
                  }
                />

                <span className="text-[13px] font-medium text-text-secondary">
                  Open to remote full-stack roles &amp; freelance projects.
                </span>
              </div>
            </Reveal>
          </div>
          {/* Left — the two contact cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <Reveal>
                <div className="flex h-full min-h-[360px] flex-col justify-between rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
                  <div>
                    <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                      Email
                    </span>

                    <h3 className="mt-5 break-words font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary lg:text-[22px]">
                      {site.email}
                    </h3>

                    <div className="mt-8">
                      <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                        Best for
                      </span>

                      <ul className="mt-4 space-y-3">
                        {EMAIL_BENEFITS.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-[15px] leading-[1.6] text-text-secondary"
                          >
                            <span className="h-1 w-1 rounded-full bg-text-tertiary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button
                    href={`mailto:${site.email}`}
                    variant="primary"
                    className="mt-10 w-full"
                  >
                    Send Email
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="flex h-full min-h-[360px] flex-col justify-between rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
                  <div>
                    <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                     LinkedIn
                    </span>

                    <h3 className="mt-5 font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary lg:text-[22px]">
                    Maheen Zuhra
                    </h3>

                    <p className="mt-8 text-[15px] leading-[1.6] text-text-secondary">
                     Connect with me, or message me about a role or project.
                    </p>
                  </div>

                  <Button
                    href={linkedinHref}
                    variant="secondary"
                    external
                    className="mt-10 w-full"
                  >
                    Connect on LinkedIn
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
                </div>



              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
