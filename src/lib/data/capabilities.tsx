import type { LucideIcon } from "lucide-react";
import {
  MessageCircle,
  Search,
  Users,
  Workflow,
  FileText,
  SlidersHorizontal,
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
  // {
  //   title: "Workflow Automation",
  //   description: "Reduce repetitive tasks through automated, AI-powered workflows.",
  //   icon: Workflow,
  // },
  // {
  //   title: "Content Assistance",
  //   description: "Generate summaries, suggestions, and structured information for users.",
  //   icon: FileText,
  // },
  // {
  //   title: "Prompt Engineering",
  //   description: "Design effective prompts that improve responses and overall product quality.",
  //   icon: SlidersHorizontal,
  // },
];
