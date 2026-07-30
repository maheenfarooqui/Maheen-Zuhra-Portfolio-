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
  name: "Bite Reserve",
  slug: "Bite Reserve",

  summary:
    "A full-stack restaurant management platform that lets customers order food, reserve tables, and track their orders while providing administrators with a real-time dashboard to manage operations.",

  problem:
    "The restaurant needed a modern online ordering system that simplified table reservations and order management. Manual communication made it difficult to track orders and update customers efficiently.",

  solution:
    "Built a responsive web application using React and Firebase with customer ordering, table reservation, and a real-time admin dashboard where staff can manage and update order statuses from Pending to Preparing to Completed.",

  result:
    "Delivered a streamlined digital ordering experience with real-time data synchronization, simplified restaurant management, and a faster workflow for both customers and administrators.",

  tech: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Firebase",
    "Lucide React"
  ],

  liveUrl: "https://bitereserve.netlify.app/",
  githubUrl: "https://github.com/maheenfarooqui/Bite-Reserve",

  image: "/images/projects/bitereserve.png",

  alt: "Bite Reserve restaurant management dashboard displayed on a laptop.",

  learning: [
    "Designing and building a complete CRUD application with Firebase.",
    "Managing real-time restaurant data using Firestore.",
    "Implementing role-based features for customers and administrators.",
    "Building order lifecycle management from Pending to Preparing to Completed.",
    "Creating reusable React components for scalable development.",
    "Designing responsive interfaces focused on usability across devices."
  ],
},
{
  name: "Nex Mart",
  slug: "Nex Mart",

  summary:
    "A marketplace MVP where users can buy products, create seller accounts, and manage listings through a simple, responsive interface.",

  problem:
    "Small sellers often rely on social media to sell products, making it difficult to organize listings, manage inventory, and provide buyers with a structured shopping experience.",

  solution:
    "Built a marketplace where users can browse products, register as sellers, upload product images, and manage listings using Firebase for authentication and real-time data storage.",

  result:
    "Delivered a functional marketplace MVP demonstrating user authentication, product management, image uploads, and an end-to-end buying and selling workflow.",

  tech: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Firebase",
    "Lucide React"
  ],

  liveUrl: "https://nextgenmart.netlify.app/",

  githubUrl: "https://github.com/maheenfarooqui/nexmart",

  image: "/images/projects/nexmart.png",

  alt: "Nex Mart marketplace homepage displayed on a laptop screen",

  learning: [
    "Implementing Firebase Authentication",
    "Building CRUD operations with Firestore",
    "Uploading and managing product images",
    "Designing buyer and seller workflows",
    "Managing application state across multiple pages",
    "Building a complete marketplace MVP with React"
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
];
