/**
 * Shared Framer Motion tokens — Design System §11.
 * Every animated component in the app should pull ease/duration from here
 * rather than hardcoding values, so motion stays consistent site-wide.
 */

export const ease = [0.22, 1, 0.36, 1] as const;

export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.5,
  reveal: 0.9,
} as const;
