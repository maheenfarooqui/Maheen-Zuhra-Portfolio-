export interface EvidenceItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const evidenceItems: EvidenceItem[] = [
  {
    title: "GitHub Activity",
    description:
      "Contribution history and repository activity — a record of consistent, ongoing work.",
    image: "/images/proof-of-work/github-activity.jpg",
    alt: "GitHub contribution graph showing consistent activity",
  },
  {
    title: "Live Projects",
    description: "Deployed applications, running in production and reachable by anyone.",
    image: "/images/proof-of-work/live-projects.jpg",
    alt: "A deployed application running live in a browser",
  },
  {
    title: "Case Studies",
    description: "Real projects broken down by problem, solution, and outcome.",
    image: "/images/proof-of-work/case-studies.jpg",
    alt: "A case study document outlining a project's problem and outcome",
  },
  {
    title: "Code Quality",
    description: "Reusable components, clear folder structure, and clean architecture in practice.",
    image: "/images/proof-of-work/code-quality.jpg",
    alt: "A well-organized codebase and folder structure",
  },
  {
    title: "Learning Journey",
    description:
      "Recent experiments and technologies picked up along the way — growth, not a course list.",
    image: "/images/proof-of-work/learning-journey.jpg",
    alt: "Notes and experiments from ongoing learning",
  },
  {
    title: "Deployment Workflow",
    description: "Version control, review, and release — the workflow behind every shipped update.",
    image: "/images/proof-of-work/deployment-workflow.jpg",
    alt: "A deployment pipeline shipping a production release",
  },
];
