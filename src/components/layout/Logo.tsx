// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";

// export function Logo() {
//   return (
//     <Link href="/" className="group inline-flex items-center">
//       <motion.div
//         initial={false}
//         whileHover="hover"
//         className="flex items-center"
//       >
//         {/* Logo */}
//         <motion.div
//           variants={{
//             hover: {
//               x: -4,
//               transition: {
//                 type: "spring",
//                 stiffness: 320,
//                 damping: 22,
//               },
//             },
//           }}
//           className="relative flex items-center"
//         >
//           <Image
//             src="/images/logo.png"
//             alt="Maheen Zuhra"
//             width={90}
//             height={90}
//             priority
//           />
//         </motion.div>

//         {/* Growing Line */}
//         <motion.div
//           variants={{
//             hover: {
//               width: 42,
//               opacity: 1,
//             },
//           }}
//           transition={{
//             duration: 0.22,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           initial={{
//             width: 0,
//             opacity: 0,
//           }}
//           className="mx-2 h-px bg-black"
//         />

//         {/* Name */}
//         <motion.span
//           variants={{
//             hover: {
//               opacity: 1,
//               clipPath: "inset(0% 0% 0% 0%)",
//               x: 0,
//             },
//           }}
//           transition={{
//             duration: 0.25,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           initial={{
//             opacity: 0,
//             clipPath: "inset(0 100% 0 0)",
//             x: -8,
//           }}
//           className="overflow-hidden whitespace-nowrap font-heading text-[16px] font-medium tracking-[-0.02em]"
//         >
//           aheen Zuhra
//         </motion.span>
//       </motion.div>
//     </Link>
//   );
// }








"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function Logo() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/"
      className="inline-flex items-center overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex h-10 items-center">
        {/* Name */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{
                x: -40,
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: -20,
                opacity: 0,
              }}
              transition={{
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-0 whitespace-nowrap font-heading text-[18px] font-medium tracking-[-0.02em] text-text-primary"
            >
              Maheen Zuhra
            </motion.span>
          )}
        </AnimatePresence>

        {/* Logo */}
        <motion.div
          animate={
            hovered
              ? {
                  x: 125,
                  opacity: 0,
                }
              : {
                  x: 0,
                  opacity: 1,
                }
          }
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10"
        >
          <Image
            src="/images/logo.png"
            alt="Maheen Zuhra"
            width={122}
            height={33}
            priority
          />
        </motion.div>
      </div>
    </Link>
  );
}



