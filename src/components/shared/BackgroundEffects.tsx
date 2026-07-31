"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

 export function BackgroundEffects() {
   const particles = useMemo(
   () =>
      Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: 18 + Math.random() * 12,
        delay: Math.random() * 8,
      })),
    []
  );
  console.log("hellow");

  return (
    <div
      aria-hidden="true"
     className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-red-600"
    >
      {/* Background */}
      <div className="fixed inset-0 z-0 " />
{/* Aurora 1 */}
<motion.div
  className="absolute -left-52 top-10 h-[650px] w-[650px] rounded-full bg-white/[0.045] blur-[180px]"
  animate={{
    x: [-40, 40, -40],
    y: [-20, 20, -20],
    scale: [1, 1.08, 1],
  }}
  transition={{
    duration: 32,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>

{/* Aurora 2 */}
<motion.div
  className="absolute -right-52 bottom-0 h-[750px] w-[750px] rounded-full bg-white/[0.035] blur-[220px]"
  animate={{
    x: [30, -30, 30],
    y: [15, -15, 15],
    scale: [1.05, 0.95, 1.05],
  }}
  transition={{
    duration: 42,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>



      {/* Particles */}
 <div className="absolute inset-0 bg-bg" />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            opacity: 0.3,
            filter: "blur(0.5px)",
          }}
        animate={{
  x: [0, -8, 6, 0],
  y: [0, -12, 10, 0],
  opacity: [0.15, 0.45, 0.2, 0.15],
  scale: [1, 1.2, 0.9, 1],
}}
         transition={{
  duration: particle.duration,
  repeat: Infinity,
  ease: "easeInOut",
  delay: particle.delay,
}}
        />
      ))}
    

      {/* Aurora */}
      <div className="absolute inset-0">
      <motion.div
  className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-white/5 blur-[180px]"
  animate={{
    x: [-40, 40, -40],
    y: [-20, 20, -20],
  }}
  transition={{
    duration: 35,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>

<motion.div
  className="absolute -right-52 bottom-0 h-[600px] w-[600px] rounded-full bg-white/4 blur-[220px]"
  animate={{
    x: [30, -30, 30],
    y: [20, -20, 20],
  }}
  transition={{
    duration: 45,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
      </div>

      {/* Noise */}
      <div className="absolute inset-0">
        {/* Phase 4 */}
        <div
  className="absolute inset-0 opacity-[0.03] bg-repeat mix-blend-soft-light"
  style={{
    backgroundImage: "url('/images/noise.png')",
  }}
/>
      </div>

      {/* Shooting Star */}
    
    </div>
  );
}

