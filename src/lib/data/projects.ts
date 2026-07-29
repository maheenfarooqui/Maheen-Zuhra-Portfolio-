export interface Project {
  name: string;
  slug: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  alt: string;
  learning: string[];
}

export const projects: Project[] = [
  {
    name: "Bookie",
    slug: "Bookie",
    summary:
      "A voice-first AI book companion that transforms PDFs into interactive conversations using real-time voice AI.",
    problem:
      "Reading lengthy PDFs can feel passive and time-consuming. Users often want a faster, more natural way to explore, understand, and revisit information.",
    solution:
      "Built a full-stack AI application that converts books into interactive voice companions. Users can upload PDFs, choose AI voice personas, ask questions naturally, generate summaries, and view live conversation transcripts through a modern interface.",

    result:
      "Demonstrates real-time AI voice interactions, authentication, PDF management, and modern full-stack development using Next.js and AI APIs.",

    tech: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Clerk",
      "MongoDB",
      "Vapi AI",
      "ElevenLabs",
      "OpenAI",
    ],
    liveUrl: "https://bookie-smoky.vercel.app/",
    githubUrl: "https://github.com/maheenfarooqui/Bookie",
    image: "/images/projects/bookie.png",
    alt: "Bookie AI voice companion interface allowing users to talk with PDF books.",
    learning: [
      "Working with AI voice APIs",
      "Authentication with Clerk",
      "Managing MongoDB data models",
      "Building production-ready Next.js applications",
      "Integrating multiple third-party APIs",
      "Designing AI-first user experiences",
    ],
  },
 {
  name: "Siddiqui Consultant",
  slug: "Siddiqui Consultant",

  summary:
    "A modern consultancy website redesigned to replace an outdated static site with a faster, mobile-friendly experience focused on trust, branding, and direct client conversions.",

  problem:
    "The previous website was built with basic HTML and CSS, had inconsistent branding, limited responsiveness, and made it difficult for potential clients to contact the business quickly.",

  solution:
    "Rebuilt the website using React, Vite, and Tailwind CSS with a modern UI, improved branding, responsive layouts, and one-click Call and WhatsApp actions to help visitors connect instantly without filling lengthy forms.",

  result:
    "Delivered a faster and more professional website with a stronger visual identity, improved mobile usability, and simplified customer communication through direct contact options.",

  tech: [
    "React",
    "Vite",
    "Tailwind CSS",
    "JavaScript",
    "Lucide React"
  ],

  liveUrl: "https://siddiquiconsultant.netlify.app/",
  githubUrl: "https://github.com/maheenfarooqui/Siidiqui-Consultant",

  image: "/images/projects/siddiquiconsultant.png",

  alt: "Siddiqui Consultant website homepage displayed on a laptop.",

  learning: [
    "Planning a website redesign around real business goals instead of only visuals.",
    "Building responsive layouts that work consistently across devices.",
    "Creating a stronger visual identity through typography, spacing, and branding.",
    "Improving user conversion with clear Call-to-Action buttons like Call and WhatsApp.",
    "Structuring reusable React components for easier maintenance and future updates.",
    "Optimizing performance with React, Vite, and Tailwind CSS."
  ],
},
  {
    name: "Atlas",
    slug: "atlas",
    summary:
      "An internal tools builder that turns a spreadsheet into a working app in minutes.",
    problem:
      "Ops teams needed custom internal tools constantly, but every request meant weeks in the engineering backlog.",
    solution:
      "Atlas connects directly to existing databases and spreadsheets, then generates a fully editable interface — tables, forms, and approval flows — that non-engineers can adjust themselves.",
    result:
      "Internal tool requests that used to take three weeks now ship the same afternoon, freeing engineering to focus on the core product.",
    tech: ["React", "TypeScript", "Tailwind", "Supabase"],
    liveUrl: "https://example.com/atlas",
    githubUrl: "https://github.com/example/atlas",
    image: "/images/projects/atlas.jpg",
    alt: "Atlas internal tools builder shown on a laptop screen",
    learning: [
      "Working with AI voice APIs",
      "Authentication with Clerk",
      "Managing MongoDB data models",
      "Building production-ready Next.js applications",
      "Integrating multiple third-party APIs",
      "Designing AI-first user experiences",
    ],
  },
  {
    name: "Nova",
    slug: "nova",
    summary:
      "An AI content studio that keeps a brand's voice consistent across every channel.",
    problem:
      "A growing marketing team was producing content faster than anyone could keep the tone and messaging consistent.",
    solution:
      "Nova is trained on a brand's existing copy and guidelines, then drafts on-brand posts, emails, and ad variants that a writer can refine instead of starting from a blank page.",
    result:
      "Content output tripled while brand review cycles shortened, since drafts now arrive close to final on the first pass.",
    tech: ["Next.js", "TypeScript", "Tailwind", "OpenAI"],
    liveUrl: "https://example.com/nova",
    githubUrl: "https://github.com/example/nova",
    image: "/images/projects/nova.jpg",
    alt: "Nova content studio interface shown on a laptop screen",
    learning: [
      "Working with AI voice APIs",
      "Authentication with Clerk",
      "Managing MongoDB data models",
      "Building production-ready Next.js applications",
      "Integrating multiple third-party APIs",
      "Designing AI-first user experiences",
    ],
  },
];
