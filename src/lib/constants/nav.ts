export interface NavLink {
  label: string;
  href: string;
  /** Matches a section id on the home page, for the active-link indicator. */
  sectionId: string;
}

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];
