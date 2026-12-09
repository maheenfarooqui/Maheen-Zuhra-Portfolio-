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
  githubUrl: string;
  image: string;
  alt: string;
}

export const projects: Project[] = [
    {
    name: "Al-Nahal Honey",
    slug: "al-nahal-honey",

    summary: "Demo Project: Full-Stack E-commerce Store",
    for: "Small brands that want to sell their products online",
    problem:
      "Small brands often sell through chats and social media, where products, orders and customer details are hard to manage.",

    solution:
      "Built a full-stack online store with a product catalog, product details, shopping cart and checkout flow, email and Google login, and an admin panel to create, edit and delete products with image uploads.",

    result:
      "A complete store flow from browsing to checkout, and an admin who can manage products without touching code.",

    tech: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "ImageKit",
    ],

    liveUrl: "https://al-nahal.vercel.app/",
    githubUrl: "https://github.com/maheenfarooqui/AL-NAHAL", // TODO: add GitHub repo link

    image: "/images/projects/al-nahal.webp",

    alt: "Al-Nahal Honey online store homepage displayed on a laptop.",
  },

{
  name: "Sahulat",
  slug: "sahulat",

  summary: "Full-Stack Everyday Services Booking & Management Platform",

  for: "Households, service providers, and marketplace administrators",

  problem:
    "Finding and managing everyday services such as home maintenance and health appointments through phone calls and messages can be time-consuming, difficult to track, and unreliable.",

  solution:
    "Developed a full-stack services marketplace where customers can book and track services, providers can manage jobs, and admins can oversee the platform. Implemented role-based authentication, provider verification, real-time booking updates using Socket.IO, notifications, and a simulated wallet payment system.",

  result:
    "A centralized platform that simplifies service bookings, improves communication between customers and providers, enables real-time job tracking, and gives administrators better control over marketplace operations.",

  tech: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Socket.IO",
    "JWT",
    "Bcrypt",
    "Multer"
  ],

  liveUrl: "https://sahalut-io.vercel.app/",
  githubUrl: "https://github.com/maheenfarooqui/sahalut.io",

  image: "/images/projects/sahulat.png",

  alt: "Sahulat services marketplace with customer booking and admin dashboard."
},

  {
    name: "Inventory & Warehouse System",
    slug: "inventory-warehouse-system",

    summary: "Demo Project: Role-Based Inventory Management",
    for: "Businesses that manage products across warehouses",
    problem:
      "Tracking stock in spreadsheets makes it easy to lose track of what is in which warehouse, and to sell items that are not actually available.",

    solution:
      "Built a role-based system for Admins, Warehouse Managers, Suppliers and Sales Representatives, with stock-in and stock-out tracking, sales orders that check available stock, supply requests and low-stock alerts.",

    result:
      "Stock can never go negative, every movement is recorded, and low-stock products are flagged automatically.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "bcrypt",
      "ImageKit",
    ],

    liveUrl: "https://inventory-warehouse-system.vercel.app/",
    githubUrl: "https://github.com/maheenfarooqui/inventory-warehouse-system", // TODO: add GitHub repo link

    image: "/images/projects/inventory.webp",

    alt: "Inventory and warehouse management dashboard displayed on a laptop.",
  },
  {
    name: "Clinic Appointment System",
    slug: "clinic-appointment-system",

    summary: "Demo Project: Online Appointment Booking",
    for: "Clinics and doctors who take appointments from patients",
    problem:
      "Booking appointments by phone leads to confusion, double bookings and patients who never know if their request was accepted.",

    solution:
      "Built separate dashboards for patients, doctors and admins. Patients search for doctors and book appointments, doctors approve or reject requests, and admins manage users and monitor all appointments.",

    result:
      "Patients can see the status of every request, and doctors handle all their appointments in one place.",

    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "bcrypt"],

    liveUrl: "https://appointment-clinic-demo-system.vercel.app/",
    githubUrl: "https://github.com/maheenfarooqui/appointment-clinic-demo-system", // TODO: add GitHub repo link

    image: "/images/projects/clinic.webp",

    alt: "Clinic appointment system dashboard displayed on a laptop.",
  },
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

    tech: ["React", "Vite", "Tailwind CSS", "JavaScript", "Lucide React"],

    liveUrl: "https://siddiquiconsultant.netlify.app/",
    githubUrl: "https://github.com/maheenfarooqui/Siidiqui-Consultant", // TODO: add GitHub repo link

    image: "/images/projects/siddiquiconsultant.webp",

    alt: "Siddiqui Consultant website homepage displayed on a laptop.",
  },
  {
    name: "Gym Website",
    slug: "gym-website",

    summary: "Website for Gyms and Fitness Studios",
    for: "Gyms, fitness studios, and personal trainers",
    problem:
      "Many gyms have no website, or one that is hard to use on mobile, so new members can't easily find fees, timings, or how to join.",

    solution:
      "Built a modern, mobile-friendly gym website that shows membership plans, trainers, timings, and location, with a one-tap WhatsApp button so visitors can join or ask questions instantly.",

    result:
      "A professional online presence that turns visitors into members.",

    tech: ["React", "Tailwind CSS"],

    liveUrl: "https://gym-demo-sigma-lime.vercel.app/",
    githubUrl: "https://github.com/maheenfarooqui/Gym-Demo", // TODO: add GitHub repo link

    image: "/images/projects/gym.webp",

    alt: "Gym website homepage displayed on a laptop.",
  },
  {
    name: "Bite Reserve",
    slug: "Bite Reserve",

    summary: "Restaurant Ordering & Table Booking System",
    for: "Restaurants and cafes",
    problem:
      "Orders and table reservations were handled over phone calls and messages, which made tracking difficult and caused confusion.",

    solution:
      "Built a website where customers can order food and book tables online, plus an admin dashboard where staff can update each order from Pending to Preparing to Completed in real time.",

    result:
      "Faster order handling, fewer mistakes, and customers who always know the status of their order.",

    tech: ["React", "Vite", "Tailwind CSS", "Firebase", "Lucide React"],

    liveUrl: "https://bitereserve.netlify.app/",
    githubUrl: "https://github.com/maheenfarooqui/Bite-Reserve", // TODO: add GitHub repo link

    image: "/images/projects/bitereserve.webp",

    alt: "Bite Reserve restaurant management dashboard displayed on a laptop.",
  },

];