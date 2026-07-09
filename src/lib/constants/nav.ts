export interface NavLink {
  label: string;
  href: string;
  /** Matches a section id on the home page, for the active-link indicator. */
  sectionId: string;
}

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Approach", href: "/#approach", sectionId: "approach" },
  { label: "Process", href: "/#process", sectionId: "process" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];
