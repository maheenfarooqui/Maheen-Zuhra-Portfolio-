// "use client";

// import { useForm } from "react-hook-form";
// import { ArrowUpRight } from "lucide-react";
// import { Reveal } from "@/components/shared/Reveal";
// import { site } from "@/lib/constants/site";

// interface ContactFormValues {
//   name: string;
//   email: string;
//   message: string;
// }

// /**
//  * Contact — Design System compliant.
//  *
//  * Same 5/7 split as the rest of the page: left is a short, direct
//  * invitation to reach out plus a direct email link; right is a minimal
//  * form. Inputs use an underline style (no boxed borders) to stay light
//  * on a page that's otherwise full of bordered cards.
//  */
// export function Contact() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting, isSubmitSuccessful },
//     reset,
//   } = useForm<ContactFormValues>();

//   async function onSubmit(values: ContactFormValues) {
//     // Wire this up to a real endpoint (e.g. an API route or form
//     // service) later — logging keeps this deliverable dependency-free.
//     console.log("Contact form submission:", values);
//     await new Promise((resolve) => setTimeout(resolve, 600));
//     reset();
//   }

//   return (
//     <section id="contact" aria-label="Contact" className="w-full bg-bg">
//       <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
//         <Reveal className="max-w-[640px]">
//           <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
//             Let&apos;s Work Together
//           </h2>
//           <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
//             Have a project in mind, or just want to talk through an idea?
//             The form below is the fastest way to reach me.
//           </p>
//         </Reveal>

//         <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
//           <div className="lg:col-span-5">
//             <Reveal className="lg:sticky lg:top-32">
//               <a
//                 href={`mailto:${site.email}`}
//                 className="inline-flex items-center gap-2 font-heading text-[22px] font-medium text-text-primary transition-colors duration-150 ease-out hover:text-text-secondary lg:text-[24px]"
//               >
//                 {site.email}
//                 <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
//               </a>
//               <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.7] text-text-secondary">
//                 Based remotely, working with teams and clients wherever
//                 they are.
//               </p>
//             </Reveal>
//           </div>

//           <div className="lg:col-span-7">
//             <Reveal delay={0.08}>
//               <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
//                   >
//                     Name
//                   </label>
//                   <input
//                     id="name"
//                     type="text"
//                     autoComplete="name"
//                     aria-invalid={errors.name ? "true" : "false"}
//                     className="mt-3 w-full border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
//                     placeholder="Your name"
//                     {...register("name", { required: "Please share your name." })}
//                   />
//                   {errors.name && (
//                     <p className="mt-2 text-[13px] text-text-secondary">{errors.name.message}</p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
//                   >
//                     Email
//                   </label>
//                   <input
//                     id="email"
//                     type="email"
//                     autoComplete="email"
//                     aria-invalid={errors.email ? "true" : "false"}
//                     className="mt-3 w-full border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
//                     placeholder="you@company.com"
//                     {...register("email", {
//                       required: "Please share an email so I can reply.",
//                       pattern: { value: /^\S+@\S+\.\S+$/, message: "That doesn't look like a valid email." },
//                     })}
//                   />
//                   {errors.email && (
//                     <p className="mt-2 text-[13px] text-text-secondary">{errors.email.message}</p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="message"
//                     className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary"
//                   >
//                     Message
//                   </label>
//                   <textarea
//                     id="message"
//                     rows={4}
//                     aria-invalid={errors.message ? "true" : "false"}
//                     className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-[16px] text-text-primary outline-none transition-colors duration-150 ease-out placeholder:text-text-tertiary focus:border-text-primary"
//                     placeholder="What are you building?"
//                     {...register("message", { required: "Let me know a little about the project." })}
//                   />
//                   {errors.message && (
//                     <p className="mt-2 text-[13px] text-text-secondary">{errors.message.message}</p>
//                   )}
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="inline-flex w-full items-center justify-center rounded-md bg-text-primary px-8 py-4 text-[15px] font-medium tracking-[0.01em] text-bg transition-all duration-150 ease-out hover:bg-[#EAEAEA] active:scale-[0.98] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary disabled:opacity-60 sm:w-auto"
//                 >
//                   {isSubmitting ? "Sending..." : "Send Message"}
//                 </button>

//                 {isSubmitSuccessful && (
//                   <p role="status" className="text-[14px] text-text-secondary">
//                     Thanks — your message is in. I&apos;ll get back to you soon.
//                   </p>
//                 )}
//               </form>
//             </Reveal>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/shared/Button";
import { site } from "@/lib/constants/site";
import { ease, duration } from "@/lib/motion/variants";

const EMAIL_BENEFITS = ["Job Opportunities", "Freelance Projects", "Product Discussions"];

const FOOTER_LINKS = [
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "GitHub", href: site.github, external: true },
  { label: "Resume", href: "/resume.pdf", external: true },
];

const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hi Maheen, I found your portfolio and would love to connect."
)}`;

/**
 * Contact — the closing section. No form: every path to reach out is a
 * single click (mailto / WhatsApp / resume / social). Cards lift and
 * brighten on hover; the underline links use a background-size reveal
 * rather than text-decoration. Fades in once on scroll and honors
 * prefers-reduced-motion for the one continuous animation (the status
 * dot) — everything else here already only plays once.
 */
export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="flex min-h-[90vh] w-full flex-col justify-center border-t border-border bg-bg py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        {/* Top — centered intro */}
        <Reveal className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            Contact
          </span>

          <h2 className="mt-6 font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[48px]">
            Let&apos;s Build Something Together
          </h2>

          <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.7] text-text-secondary lg:text-[18px]">
            Whether you&apos;re hiring, building a new product, or simply
            exploring an idea, I&apos;d love to hear from you. The quickest
            way to reach me is through email or WhatsApp.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border px-5 py-2.5">
            <motion.span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-text-primary"
              animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 0.35, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 2.4, ease: "easeInOut", repeat: Infinity }
              }
            />
            <span className="text-[13px] font-medium text-text-secondary">
              Currently Open for Remote Opportunities &amp; Freelance Projects
            </span>
          </div>
        </Reveal>

        {/* Two contact cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong lg:p-10">
              <div>
                <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  Email
                </span>
                <p className="mt-4 break-words font-heading text-[24px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[28px]">
                  {site.email}
                </p>

                <div className="mt-8">
                  <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                    Best for
                  </span>
                  <ul className="mt-4 space-y-2">
                    {EMAIL_BENEFITS.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-[15px] text-text-secondary">
                        <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-text-tertiary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button href={`mailto:${site.email}`} variant="primary" className="mt-10 w-full">
                Send Email
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong lg:p-10">
              <div>
                <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
                  WhatsApp
                </span>
                <p className="mt-4 font-heading text-[24px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[28px]">
                  {site.phoneDisplay}
                </p>

                <p className="mt-8 max-w-[36ch] text-[15px] leading-[1.6] text-text-secondary">
                  Usually replies within a few hours.
                </p>
              </div>

              <Button href={whatsappHref} variant="secondary" external className="mt-10 w-full">
                Start a Conversation
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Divider + minimal footer links */}
        <Reveal className="mt-16 lg:mt-20">
          <div className="border-t border-border" />

          <nav aria-label="Social" className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group relative text-[15px] text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-0 bg-text-primary transition-all duration-300 ease-out group-hover:w-full"
                />
              </a>
            ))}
          </nav>
        </Reveal>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: duration.base, ease, delay: 0.15 }}
          className="mt-16 flex flex-col items-center gap-1 text-center lg:mt-20"
        >
          <p className="text-[13px] text-text-tertiary">© 2026 {site.name}</p>
          <p className="text-[13px] text-text-tertiary">Designed &amp; Developed by {site.name}.</p>
        </motion.div>
      </div>
    </section>
  );
}

