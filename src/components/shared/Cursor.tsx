"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function Cursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 550,
    damping: 35,
    mass: 0.25,
  });

  const y = useSpring(mouseY, {
    stiffness: 550,
    damping: 35,
    mass: 0.25,
  });

  const [variant, setVariant] = useState<"default" | "link" | "button" | "image">("default");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);

    const updateVariant = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (target.closest("[data-cursor='button']")) {
        setVariant("button");
      } else if (target.closest("[data-cursor='image']")) {
        setVariant("image");
      } else if (target.closest("a")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", updateVariant);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", updateVariant);
    };
  }, []);

  const variants = {
    default: {
      width: 18,
      height: 18,
      backgroundColor: "rgba(255,255,255,0)",
      borderWidth: 1,
    },

    link: {
      width: 28,
      height: 28,
      backgroundColor: "rgba(255,255,255,.06)",
      borderWidth: 1,
    },

    button: {
      width: 52,
      height: 52,
      backgroundColor: "rgba(255,255,255,.12)",
      borderWidth: 1.5,
    },

    image: {
      width: 90,
      height: 90,
      backgroundColor: "rgba(255,255,255,.08)",
      borderWidth: 1,
    },
  };

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
    >
      <motion.div
        animate={variant}
        variants={variants}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 28,
        }}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white backdrop-blur-sm"
      >
        {variant === "image" && (
          <div className="flex h-full items-center justify-center text-[11px] font-medium tracking-[0.15em] text-white">
            VIEW
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}