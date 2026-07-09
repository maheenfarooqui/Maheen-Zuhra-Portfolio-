"use client";

import { useForm } from "react-hook-form";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { site } from "@/lib/constants/site";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

/**
 * Contact — Design System compliant.
 *
 * Same 5/7 split as the rest of the page: left is a short, direct
 * invitation to reach out plus a direct email link; right is a minimal
 * form. Inputs use an underline style (no boxed borders) to stay light
 * on a page that's otherwise full of bordered cards.
 */
export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormValues>();

  async function onSubmit(values: ContactFormValues) {
    // Wire this up to a real endpoint (e.g. an API route or form
    // service) later — logging keeps this deliverable dependency-free.
    console.log("Contact form submission:", values);
    await new Promise((resolve) => setTimeout(resolve, 600));
    reset();
  }

  return (
    <section id="contact" aria-label="Contact" className="w-full bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <Reveal className="max-w-[640px]">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
            Let&apos;s Work Together
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
            Have a project in mind, or just want to talk through an idea?
            The form below is the fastest way to reach me.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 font-heading text-[22px] font-medium text-text-primary transition-colors duration-150 ease-out hover:text-text-secondary lg:text-[24px]"
              >
                {site.email}
                <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.7] text-text-secondary">
                Based remotely, working with teams and clients wherever
                they are.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
                <div>
                  <label
                    htmlFor="name"
                    className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={errors.name ? "true" : "false"}
                    className="mt-3 w-full border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
                    placeholder="Your name"
                    {...register("name", { required: "Please share your name." })}
                  />
                  {errors.name && (
                    <p className="mt-2 text-[13px] text-text-secondary">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? "true" : "false"}
                    className="mt-3 w-full border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
                    placeholder="you@company.com"
                    {...register("email", {
                      required: "Please share an email so I can reply.",
                      pattern: { value: /^\S+@\S+\.\S+$/, message: "That doesn't look like a valid email." },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-2 text-[13px] text-text-secondary">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    aria-invalid={errors.message ? "true" : "false"}
                    className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
                    placeholder="What are you building?"
                    {...register("message", { required: "Let me know a little about the project." })}
                  />
                  {errors.message && (
                    <p className="mt-2 text-[13px] text-text-secondary">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-md bg-text-primary px-8 py-4 text-[15px] font-medium tracking-[0.01em] text-bg transition-all duration-150 ease-out hover:bg-[#EAEAEA] active:scale-[0.98] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {isSubmitSuccessful && (
                  <p role="status" className="text-[14px] text-text-secondary">
                    Thanks — your message is in. I&apos;ll get back to you soon.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
