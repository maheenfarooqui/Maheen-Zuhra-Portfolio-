export interface BuildMoment {
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const buildMoments: BuildMoment[] = [
  {
    title: "VS Code Workspace",
    caption: "Where every product starts — organized, deliberate, one problem at a time.",
    image: "/images/behind-the-build/vscode.jpg",
    alt: "A code editor workspace mid-build",
  },
  {
    title: "GitHub Repository",
    caption: "A clear commit history is a paper trail of decisions, not just changes.",
    image: "/images/behind-the-build/github.jpg",
    alt: "A version-controlled repository of a project in progress",
  },
  {
    title: "Design Notes",
    caption: "Ideas get worked out on paper long before they reach a screen.",
    image: "/images/behind-the-build/design-notes.jpg",
    alt: "Handwritten design notes and sketches",
  },
  {
    title: "Wireframes",
    caption: "Structure first, polish later — layout decisions made before any styling.",
    image: "/images/behind-the-build/wireframes.jpg",
    alt: "Low-fidelity wireframes of an application layout",
  },
  {
    title: "Terminal",
    caption: "The quiet, repetitive work that never makes it into a case study.",
    image: "/images/behind-the-build/terminal.jpg",
    alt: "A terminal window running a build process",
  },
  {
    title: "Deployment",
    caption: "The moment a project stops being local and becomes real.",
    image: "/images/behind-the-build/deployment.jpg",
    alt: "A deployment pipeline shipping a build to production",
  },
  {
    title: "AI Planning",
    caption: "Mapping out where AI genuinely helps, before it touches any code.",
    image: "/images/behind-the-build/ai-planning.jpg",
    alt: "Notes mapping out where AI fits into a product's workflow",
  },
];
