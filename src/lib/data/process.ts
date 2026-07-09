export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "Understand the product, users, and business goals — and define the real problem before making any technical decisions.",
  },
  {
    title: "Plan",
    description:
      "Create a clear strategy, define the architecture, choose the right technologies, and organize the development workflow.",
  },
  {
    title: "Design",
    description:
      "Design clean, responsive interfaces that focus on usability, accessibility, and visual consistency.",
  },
  {
    title: "Build",
    description:
      "Develop reusable components and a scalable, production-ready frontend architecture.",
  },
  {
    title: "Optimize",
    description:
      "Improve performance, responsiveness, accessibility, SEO, and overall user experience.",
  },
  {
    title: "Launch",
    description:
      "Deploy the application, test thoroughly, and continue improving based on real feedback.",
  },
];
