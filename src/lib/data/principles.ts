export interface Principle {
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    title: "Problem First",
    description:
      "Start by understanding the real user problem before writing a single line of code.",
  },
  {
    title: "Performance Matters",
    description: "Fast experiences create better products — speed is a feature, not an extra.",
  },
  {
    title: "Simple Interfaces",
    description: "Reduce complexity wherever possible, so the product explains itself.",
  },
  {
    title: "Clean Architecture",
    description: "Build reusable, maintainable code that a team can move fast on later.",
  },
  {
    title: "AI With Purpose",
    description: "Use AI only where it genuinely improves the experience, never as a gimmick.",
  },
  {
    title: "Continuous Learning",
    description: "Keep refining skills, tools, and workflows as the craft moves forward.",
  },
];
