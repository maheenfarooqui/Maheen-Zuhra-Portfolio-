"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Initializes Lenis for the whole app and drives its RAF loop. Also
 * handles landing on a URL with a hash (e.g. /#work from another page)
 * by scrolling to that section once Lenis is ready, since Lenis
 * intercepts native anchor scrolling.
 */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        // Let the page settle before scrolling to the target section.
        requestAnimationFrame(() => lenis.scrollTo(target as HTMLElement, { immediate: true }));
      }
    }

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
