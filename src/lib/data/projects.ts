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

    image: "/images/projects/al-nahal.png",

    alt: "Al-Nahal Honey online store homepage displayed on a laptop.",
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

    image: "/images/projects/inventory.png",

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

    image: "/images/projects/clinic.png",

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

    image: "/images/projects/siddiquiconsultant.png",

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

    image: "/images/projects/gym.png",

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

    image: "/images/projects/bitereserve.png",

    alt: "Bite Reserve restaurant management dashboard displayed on a laptop.",
  },
  {
    name: "Nex Mart",
    slug: "Nex Mart",

    summary: "Online Store for Small Sellers",
    for: "Small sellers who currently sell only through Instagram or DMs",
    problem:
      "Products, prices, and orders get lost in DMs, and customers have no simple way to browse and buy.",

    solution:
      "Built an online store where sellers can create an account, upload products with images, and manage their listings, while customers can easily browse and buy.",

    result:
      "Sellers get a proper online shop instead of managing everything in chat messages.",

    tech: ["React", "Vite", "Tailwind CSS", "Firebase", "Lucide React"],

    liveUrl: "https://nextgenmart.netlify.app/",

    image: "/images/projects/nexmart.png",

    alt: "Nex Mart marketplace homepage displayed on a laptop screen.",
  },
  {
    name: "Digital Wedding Card",
    slug: "digital-wedding-card",

    summary: "Online Invitation for Weddings and Events",
    for: "Families and couples planning a wedding or event",
    problem:
      "Printed cards are costly and can't be updated, and guests keep asking for the date, venue, and directions.",

    solution:
      "Designed a beautiful digital invitation that opens on any phone and shares all the details in one place, including the event schedule and venue location, and is easy to share on WhatsApp.",

    result:
      "Guests get everything in one link, and the family saves on printing and repeated phone calls.",

    tech: ["React", "Tailwind CSS"],

    liveUrl: "https://wedding-card-orpin.vercel.app/",

    image: "/images/projects/weding.png",

    alt: "Digital wedding invitation displayed on a phone and laptop.",
  },
];