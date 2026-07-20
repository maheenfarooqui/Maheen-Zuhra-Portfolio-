export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "Every project starts by understanding the people it's built for, the goals it needs to achieve, and the problems worth solving.",
  },
  {
    title: "Define",
    description:
      "Once the problem is clear, I map out the user flow, technical approach, and project structure before writing code.",
  },
  {
    title: "Design",
    description:
      "Create interfaces that are intuitive, responsive, and visually consistent, with accessibility considered from the beginning.",
  },
  {
    title: "Build",
    description:
      "Develop reusable, maintainable components with a scalable architecture that supports long-term growth.",
  },
  {
    title: "Refine",
    description:
      "Improve performance, accessibility, and overall experience through testing, iteration, and careful attention to detail.",
  },
  {
    title: "Deliver",
    description:
      "Deliver a polished product, verify everything works as expected, and continue improving based on real feedback.",
  },
];
