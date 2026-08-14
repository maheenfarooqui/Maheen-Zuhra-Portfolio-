// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { AnimatePresence, motion } from "framer-motion";
// import { Menu, X } from "lucide-react";
// import { navLinks } from "@/lib/constants/nav";
// import { Button } from "@/components/shared/Button";
// import { ease, duration } from "@/lib/motion/variants";

// export function MobileNav() {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="md:hidden">
//       <button
//         type="button"
//         aria-label={open ? "Close menu" : "Open menu"}
//         aria-expanded={open}
//         onClick={() => setOpen((v) => !v)}
//         className="flex h-10 w-10 items-center justify-center rounded-md text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
//       >
//         {open ? (
//           <X className="h-5 w-5" strokeWidth={1.5} />
//         ) : (
//           <Menu className="h-5 w-5" strokeWidth={1.8} />
//         )}
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: duration.base, ease }}
//             className="fixed inset-x-0 top-[73px] bottom-0 z-[999] flex flex-col justify-between bg-bg px-6 pb-10 pt-10"
//           >
//             <nav aria-label="Mobile" className="flex flex-col gap-2">
//               {navLinks.map((link, index) => (
//                 <motion.div
//                   key={link.href}
//                   initial={{ opacity: 0, y: 12 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{
//                     duration: duration.base,
//                     ease,
//                     delay: index * 0.06,
//                   }}
//                   className="overflow-hidden"
//                 >
//                   <Link
//                     href={link.href}
//                     onClick={() => setOpen(false)}
//                     className="block py-4 font-heading text-[32px] font-medium tracking-[-0.01em] text-text-primary"
//                   >
//                     {link.label}
//                   </Link>
//                 </motion.div>
//               ))}
//             </nav>

//             <Button
//               href="/resume.pdf"
//               variant="primary"
//               external
//               className="w-full"
//             >
//               Download Resume
//             </Button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );

// }




"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/constants/nav";
import { Button } from "@/components/shared/Button";
import { ease, duration } from "@/lib/motion/variants";

export function MobileNav() {
  const [open, setOpen] = useState(false);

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
            className="fixed inset-x-0 bottom-0 top-[73px] z-[999] flex flex-col bg-bg px-6 pb-10 pt-10"
          >
            {/* Navigation Links */}
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-2"
            >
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

            {/* Resume Button */}
            <Button
              href="/resume.pdf"
              variant="primary"
              external
              className="mt-6 w-full"
            >
              Download Resume
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}