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
    name: "Ledger",
    slug: "ledger",
    summary:
      "A financial automation platform that closes the books in hours, not weeks.",
    problem:
      "Finance teams were reconciling invoices, receipts, and bank statements by hand across three disconnected tools.",
    solution:
      "Ledger ingests every source automatically, matches transactions with a rules engine backed by a language model for edge cases, and flags only what genuinely needs a human decision.",
    result:
      "Month-end close time fell from twelve days to under two, with a fully auditable trail for every automated match.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "OpenAI"],
    liveUrl: "https://example.com/ledger",
    githubUrl: "https://github.com/example/ledger",
    image: "/images/projects/ledger.jpg",
    alt: "Ledger financial dashboard shown on a laptop screen",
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
