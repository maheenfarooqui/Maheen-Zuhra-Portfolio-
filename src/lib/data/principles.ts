export interface Principle {
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    title: "Understand Before Building",
    description:
      "Start by understanding the real user problem before writing a single line of code.",
  },
  {
    title: "Performance by Default",
    description: "Every interaction should feel fast, responsive, and intentional. Performance isn't something added later on, it's designed from the beginning.",
  },
  {
    title: "Clarity Over Complexity",
    description: "Reduce complexity wherever possible, so the product explains itself.",
  },
  {
    title: "Built to Scale",
    description: "Build reusable, maintainable code that a team can move fast on later.",
  },
  {
    title: "AI That Solves Real Problems",
    description: "Use AI only where it genuinely improves the experience, never as a gimmick.",
  },
  {
    title: "Product Thinking",
    description: "Every technical decision should support a business goal and improve the user's experience not just demonstrate technical ability.",
  },
];
