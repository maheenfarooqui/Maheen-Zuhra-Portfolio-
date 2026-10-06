export interface Project {
  name: string;
  slug: string;
  summary: string;
  problem: string;
  solution: string;
  for: string;
  tech: string[];
  result: string;
  liveUrl: string;
  image: string;
  alt: string;
}

export const projects: Project[] = [
  {
    name: "Siddiqui Consultant",
    slug: "Siddiqui Consultant",

    summary: "Business Website Redesign",
    for: "A consultancy firm",
    problem:
      "The old website was slow, looked bad on mobile, and made it hard for potential clients to get in touch.",
    solution:
      "Rebuilt the website to be fast, clean, and mobile-friendly, with one-tap Call and WhatsApp buttons so visitors can reach the business instantly.",

    result:
      "A professional first impression and an easier way for clients to contact the business.",

    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Lucide React",
    ],

    liveUrl: "https://siddiquiconsultant.netlify.app/",

    image: "/images/projects/siddiquiconsultant.png",

    alt: "Siddiqui Consultant website homepage displayed on a laptop.",
  },
  {
    name: "Bite Reserve",
    slug: "Bite Reserve",

    summary: "Restaurant Ordering & Table Booking System",
    for: "Restaurants and cafes",
    problem:
      "Orders and table reservations were handled over phone calls and messages, which made tracking difficult and caused confusio",

    solution:
      "Built a website where customers can order food and book tables online, plus an admin dashboard where staff can update each order from Pending to Preparing to Completed in real time",
    result:
      "Faster order handling, fewer mistakes, and customers who always know the status of their order",

    tech: ["React", "Vite", "Tailwind CSS", "Firebase", "Lucide React"],

    liveUrl: "https://bitereserve.netlify.app/",

    image: "/images/projects/bitereserve.png",

    alt: "Bite Reserve restaurant management dashboard displayed on a laptop.",
  },
  {
    name: "Nex Mart",
    slug: "Nex Mart",

    summary: "Online Store for Small Sellers",
    for:
      " Small sellers who currently sell only through Instagram or DMs",
    problem:
      "Products, prices, and orders get lost in DMs, and customers have no simple way to browse and buy.",

    solution:
      "Built an online store where sellers can create an account, upload products with images, and manage their listings, while customers can easily browse and buy.",

    result:
      "Sellers get a proper online shop instead of managing everything in chat messages.",

    tech: ["React", "Vite", "Tailwind CSS", "Firebase", "Lucide React"],

    liveUrl: "https://nextgenmart.netlify.app/",

    image: "/images/projects/nexmart.png",

    alt: "Nex Mart marketplace homepage displayed on a laptop screen",
  },
];
