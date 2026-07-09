/**
 * Convenience re-exports of the site's motion wrapper components.
 * The implementations live in components/shared (alongside the
 * non-animated primitives they wrap around), so they're easy to find
 * next to related UI code — this barrel just gives a single
 * `@/components/animations` import path when that's more convenient.
 */
export { FadeIn } from "@/components/shared/FadeIn";
export { Reveal } from "@/components/shared/Reveal";
export { RevealText } from "@/components/shared/RevealText";
export { ImageReveal } from "@/components/shared/ImageReveal";
export { ease, duration } from "@/lib/motion/variants";
