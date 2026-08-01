import type { LucideIcon } from "lucide-react";
import {
  MessageCircle,
  Search,
  Users,
} from "lucide-react";

export interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const capabilities: Capability[] = [
  {
    title: "Thoughtful Integration",
    description: "AI belongs where it removes friction and improves the product—not where it simply looks impressive.",
    icon: MessageCircle,
  },
  {
    title: "Product-Focused Learning",
    description: "I'm continuously learning how AI fits into modern web products while strengthening my frontend engineering skills.",
    icon: Search,
  },
  {
    title: "Building for What's Next",
    description: "As AI becomes a standard part of digital products, I'm preparing to build interfaces that are ready for that future.",
    icon: Users,
  },

];
