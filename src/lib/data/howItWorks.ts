export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: "01",
    title: "Tell me about your project",
    description:
      "Message me on LinkedIn, Upwork or email and share what you want to build.",
  },
  {
    number: "02",
    title: "Get a clear plan and quote",
    description:
      "I send you the scope, timeline and price, so you know what to expect before we start.",
  },
  {
    number: "03",
    title: "I build, you stay updated",
    description:
      "I build in stages and share progress regularly, so you always know where things stand.",
  },
  {
    number: "04",
    title: "Review, refine and launch",
    description:
      "You review it, I make the changes, and we launch it.",
  },
];