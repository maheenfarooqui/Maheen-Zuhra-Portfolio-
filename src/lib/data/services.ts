export interface Service {
  title: string;
  description: string;
  startingPrice: string;
}

export const services: Service[] = [
  {
    title: "Business Website",
    description:
      "A professional website that shows your business online and makes it easy for customers to call or WhatsApp you.",
    startingPrice: "15,000",
  },
  {
    title: "Online Store",
    description:
      "Sell your products online with a clean store, product pages, and simple order management.",
    startingPrice: "30,000",
  },
  {
    title: "Booking & Ordering System",
    description:
      "Let customers book appointments, reserve tables, or place orders online, with a dashboard for you to manage everything.",
    startingPrice: "40,000",
  },
  {
    title: "Website Redesign",
    description:
      "Already have a slow or outdated website? I&apos;ll make it fast, mobile-friendly, and easy for customers to contact you.",
    startingPrice: "10,000",
  },
];