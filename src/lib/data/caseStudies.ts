export interface CaseStudyListItem {
  title: string;
  description: string;
}

export interface CaseStudySection {
  text: string;
  image?: string;
  alt?: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  timeline: string;
  platform: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  overview: string;
  problem: string;
  goals: string[];
  research: CaseStudySection;
  solution: CaseStudySection;
  architecture: CaseStudySection;
  techStack: string[];
  challenges: CaseStudyListItem[];
  learnings: CaseStudyListItem[];
  gallery: { image: string; alt: string }[];
  liveUrl: string;
  githubUrl: string;
}

/**
 * Two fully authored case studies to demonstrate the page and give the
 * "Next Project" navigation a real target. Additional projects (Atlas,
 * Nova — see lib/data/projects.ts) can be added here later following
 * the same shape.
 */
export const caseStudies: Record<string, CaseStudy> = {
  pulse: {
    slug: "pulse",
    name: "Pulse",
    tagline: "An AI support copilot that resolves tickets before a human ever sees them.",
    role: "Product Designer & Frontend Engineer",
    timeline: "4 months",
    platform: "Web application",
    category: "AI / Customer Support",
    coverImage: "/images/case-studies/pulse/cover.jpg",
    coverAlt: "Pulse support copilot dashboard",
    overview:
      "Pulse is a support copilot built for teams whose ticket volume was growing faster than their headcount. It reads every incoming ticket, pulls the right context, and drafts a resolution an agent can send in seconds — or resolves it automatically when the case is simple enough.",
    problem:
      "Support teams were drowning in repetitive tickets, and response times kept slipping as the product grew faster than the team could hire.",
    goals: [
      "Cut first-response time without adding headcount.",
      "Keep every automated resolution auditable and easy for an agent to override.",
      "Make the tool feel like a colleague drafting a reply, not a black box deciding for the team.",
    ],
    research: {
      text: "We spent the first two weeks inside the existing support queue — reading transcripts, timing agents, and tagging which tickets were genuinely repetitive versus which only looked that way on the surface. That distinction shaped everything that followed.",
      image: "/images/case-studies/pulse/research.jpg",
      alt: "Research notes categorizing support ticket types",
    },
    solution: {
      text: "Pulse sits inside the existing helpdesk rather than replacing it. It reads a ticket, retrieves relevant knowledge-base articles and past resolutions, and drafts a reply in the agent's queue. Agents can send, edit, or reject with one click, and every accepted draft trains the retrieval layer for next time.",
      image: "/images/case-studies/pulse/solution.jpg",
      alt: "Pulse drafting a support reply inside the helpdesk queue",
    },
    architecture: {
      text: "The frontend is a Next.js app embedded as a panel inside the existing helpdesk, communicating over a typed API layer to a retrieval service and a queue worker that handles the automatic resolutions. Every draft and its sources are logged, so a resolution can always be traced back to what it was based on.",
      image: "/images/case-studies/pulse/architecture.jpg",
      alt: "System architecture diagram for Pulse",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "OpenAI"],
    challenges: [
      {
        title: "Trust before automation",
        description:
          "Agents were understandably wary of a tool drafting replies on their behalf. We shipped a review-first mode before ever enabling full automation, so trust was earned rather than assumed.",
      },
      {
        title: "Knowing what not to automate",
        description:
          "Some tickets look repetitive but hide an angry or at-risk customer. We built explicit escalation rules so those cases always route to a human, regardless of how confident the model was.",
      },
    ],
    learnings: [
      {
        title: "Ship the override before the automation",
        description:
          "Giving agents an easy way to correct Pulse turned out to matter more to adoption than the accuracy of any single draft.",
      },
      {
        title: "Logs are a feature, not an afterthought",
        description:
          "Making every automated decision traceable was what let the support team actually sign off on turning automation on.",
      },
    ],
    gallery: [
      { image: "/images/case-studies/pulse/gallery-1.jpg", alt: "Pulse ticket queue view" },
      { image: "/images/case-studies/pulse/gallery-2.jpg", alt: "Pulse draft review panel" },
      { image: "/images/case-studies/pulse/gallery-3.jpg", alt: "Pulse escalation settings screen" },
    ],
    liveUrl: "https://example.com/pulse",
    githubUrl: "https://github.com/example/pulse",
  },
  ledger: {
    slug: "ledger",
    name: "Ledger",
    tagline: "A financial automation platform that closes the books in hours, not weeks.",
    role: "Frontend Engineer",
    timeline: "6 months",
    platform: "Web application",
    category: "Fintech / Automation",
    coverImage: "/images/case-studies/ledger/cover.jpg",
    coverAlt: "Ledger financial dashboard",
    overview:
      "Ledger replaces a finance team's month-end routine of reconciling invoices, receipts, and bank statements across three disconnected tools with a single automated pipeline that only asks for a human decision when it genuinely needs one.",
    problem:
      "Finance teams were reconciling transactions by hand every month, and the close took so long that the numbers were stale before anyone could act on them.",
    goals: [
      "Shrink month-end close from weeks to days.",
      "Keep a fully auditable trail for every automated match.",
      "Give the finance team confidence to trust automation on real money.",
    ],
    research: {
      text: "We shadowed two full close cycles before writing any code, mapping exactly where reconciliation broke down and which mismatches were genuinely ambiguous versus simply tedious.",
      image: "/images/case-studies/ledger/research.jpg",
      alt: "Research notes mapping the month-end close workflow",
    },
    solution: {
      text: "Ledger ingests every source automatically, matches transactions with a rules engine backed by a language model for edge cases, and surfaces only the handful that need a human decision — with the full evidence trail attached to each one.",
      image: "/images/case-studies/ledger/solution.jpg",
      alt: "Ledger transaction matching interface",
    },
    architecture: {
      text: "A Next.js frontend renders the reconciliation queue against a PostgreSQL-backed ledger of transactions, with a background worker running the matching rules and calling out to a language model only for the cases the rules can't resolve on their own.",
      image: "/images/case-studies/ledger/architecture.jpg",
      alt: "System architecture diagram for Ledger",
    },
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "OpenAI"],
    challenges: [
      {
        title: "Precision has no margin",
        description:
          "Unlike most automation, a wrong match here means wrong numbers on a balance sheet. Every automated match ships with its confidence and reasoning attached, not just a result.",
      },
      {
        title: "Three data sources, three formats",
        description:
          "Bank feeds, invoices, and receipts each arrived in a different shape. Normalizing them reliably took longer than building the matching logic itself.",
      },
    ],
    learnings: [
      {
        title: "Show your work, always",
        description:
          "In finance, an unexplained automated decision is worse than no automation at all. Surfacing the reasoning was non-negotiable, not a nice-to-have.",
      },
      {
        title: "Automate the boring 90%, not the hard 10%",
        description:
          "Trying to automate every edge case delayed the launch. Automating the routine matches and routing the rest to a human shipped value months sooner.",
      },
    ],
    gallery: [
      { image: "/images/case-studies/ledger/gallery-1.jpg", alt: "Ledger reconciliation queue" },
      { image: "/images/case-studies/ledger/gallery-2.jpg", alt: "Ledger transaction detail view" },
      { image: "/images/case-studies/ledger/gallery-3.jpg", alt: "Ledger monthly close summary" },
    ],
    liveUrl: "https://example.com/ledger",
    githubUrl: "https://github.com/example/ledger",
  },
  atlas: {
    slug: "atlas",
    name: "Atlas",
    tagline: "An internal tools builder that turns a spreadsheet into a working app in minutes.",
    role: "Frontend Engineer",
    timeline: "3 months",
    platform: "Web application",
    category: "Internal Tools",
    coverImage: "/images/case-studies/atlas/cover.jpg",
    coverAlt: "Atlas internal tools builder",
    overview:
      "Atlas connects directly to a team's existing databases and spreadsheets, then generates a fully editable interface — tables, forms, and approval flows — that non-engineers can adjust themselves, without waiting on an engineering backlog.",
    problem:
      "Ops teams needed custom internal tools constantly, but every request meant weeks sitting in the engineering backlog before anyone could start.",
    goals: [
      "Let non-engineers build and adjust simple internal tools themselves.",
      "Keep every generated tool connected to live data, not a static export.",
      "Make the generated interface editable without touching code.",
    ],
    research: {
      text: "We interviewed the ops team behind eleven recent internal tool requests and found the same three patterns — a table view, a form, and an approval step — showing up almost every time.",
      image: "/images/case-studies/atlas/research.jpg",
      alt: "Research notes on common internal tool request patterns",
    },
    solution: {
      text: "Atlas reads an existing table or spreadsheet, infers a sensible default interface, and lets the requester adjust fields, filters, and approval steps visually — publishing a live, connected tool in minutes.",
      image: "/images/case-studies/atlas/solution.jpg",
      alt: "Atlas builder interface generating a tool from a spreadsheet",
    },
    architecture: {
      text: "A React frontend renders a schema-driven interface generated from the connected data source, with changes saved as configuration rather than code — so a tool can be edited without a deploy.",
      image: "/images/case-studies/atlas/architecture.jpg",
      alt: "System architecture diagram for Atlas",
    },
    techStack: ["React", "TypeScript", "Tailwind", "Supabase"],
    challenges: [
      {
        title: "Enough flexibility without the complexity",
        description:
          "Every ops team wanted something slightly different. Schema-driven configuration let each tool stay flexible without turning into a full app builder no one could use.",
      },
      {
        title: "Trusting generated tools with live data",
        description:
          "Teams were nervous about a generated interface touching production data. We shipped a read-only preview mode first, so trust was built before write access was ever granted.",
      },
    ],
    learnings: [
      {
        title: "Most internal tools are the same three patterns",
        description: "Recognizing that early meant we could generalize instead of building bespoke every time.",
      },
      {
        title: "Configuration over code, wherever possible",
        description: "Keeping changes as data rather than code is what let non-engineers own their own tools.",
      },
    ],
    gallery: [
      { image: "/images/case-studies/atlas/gallery-1.jpg", alt: "Atlas generated table view" },
      { image: "/images/case-studies/atlas/gallery-2.jpg", alt: "Atlas form builder" },
      { image: "/images/case-studies/atlas/gallery-3.jpg", alt: "Atlas approval workflow settings" },
    ],
    liveUrl: "https://example.com/atlas",
    githubUrl: "https://github.com/example/atlas",
  },
  nova: {
    slug: "nova",
    name: "Nova",
    tagline: "An AI content studio that keeps a brand's voice consistent across every channel.",
    role: "Product Designer & Frontend Engineer",
    timeline: "3 months",
    platform: "Web application",
    category: "AI / Content",
    coverImage: "/images/case-studies/nova/cover.jpg",
    coverAlt: "Nova content studio interface",
    overview:
      "Nova is trained on a brand's existing copy and guidelines, then drafts on-brand posts, emails, and ad variants that a writer can refine instead of starting from a blank page every time.",
    problem:
      "A growing marketing team was producing content faster than anyone could keep the tone and messaging consistent across channels.",
    goals: [
      "Keep every draft recognizably on-brand without a human writing it from scratch.",
      "Cut review cycles by getting drafts closer to final on the first pass.",
      "Make it easy for writers to teach Nova when something reads off-brand.",
    ],
    research: {
      text: "We audited a year of published content to isolate what actually made it sound like the brand — sentence rhythm, word choice, and structure — rather than relying on a vague style guide.",
      image: "/images/case-studies/nova/research.jpg",
      alt: "Research notes analyzing brand voice patterns",
    },
    solution: {
      text: "Nova drafts posts, emails, and ad variants from a brief, grounded in the brand's own past copy, and lets a writer accept, edit, or flag a draft — with flags feeding back into what Nova reaches for next time.",
      image: "/images/case-studies/nova/solution.jpg",
      alt: "Nova drafting on-brand content from a brief",
    },
    architecture: {
      text: "A Next.js frontend renders the drafting workspace, backed by a retrieval layer over the brand's approved content library and a feedback loop that logs every edit a writer makes to a draft.",
      image: "/images/case-studies/nova/architecture.jpg",
      alt: "System architecture diagram for Nova",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind", "OpenAI"],
    challenges: [
      {
        title: "Consistency without sounding robotic",
        description:
          "Early drafts were on-brand but flat. Grounding generation in real past copy, not just guideline bullet points, made drafts sound like the brand actually writing it.",
      },
      {
        title: "Making feedback actually improve future drafts",
        description:
          "A flag from a writer only mattered if the next draft reflected it. Logging what changed, not just that something changed, made the feedback loop worth using.",
      },
    ],
    learnings: [
      {
        title: "Ground generation in real examples, not rules",
        description: "Actual past copy taught brand voice far better than a written style guide ever did.",
      },
      {
        title: "A draft only needs to be a good starting point",
        description: "Aiming for 'ready to refine' instead of 'ready to publish' set the right bar and shipped faster.",
      },
    ],
    gallery: [
      { image: "/images/case-studies/nova/gallery-1.jpg", alt: "Nova drafting workspace" },
      { image: "/images/case-studies/nova/gallery-2.jpg", alt: "Nova brand voice settings" },
      { image: "/images/case-studies/nova/gallery-3.jpg", alt: "Nova feedback and revision history" },
    ],
    liveUrl: "https://example.com/nova",
    githubUrl: "https://github.com/example/nova",
  },
};

export const caseStudySlugs = Object.keys(caseStudies);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}

/** Returns the next case study in order, wrapping around to the first. */
export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const index = caseStudySlugs.indexOf(slug);
  if (index === -1) return undefined;
  const nextSlug = caseStudySlugs[(index + 1) % caseStudySlugs.length];
  return caseStudies[nextSlug];
}
