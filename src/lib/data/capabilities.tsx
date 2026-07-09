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
    title: "AI Chat Experience",
    description: "Build conversational interfaces that help users find information faster.",
    icon: MessageCircle,
  },
  {
    title: "Smart Product Search",
    description: "Improve product discovery with natural language search.",
    icon: Search,
  },
  {
    title: "Personalized Recommendations",
    description: "Create experiences that adapt to what each user actually needs.",
    icon: Users,
  },
  {
    title: "Workflow Automation",
    description: "Reduce repetitive tasks through automated, AI-powered workflows.",
    icon: Workflow,
  },
  {
    title: "Content Assistance",
    description: "Generate summaries, suggestions, and structured information for users.",
    icon: FileText,
  },
  {
    title: "Prompt Engineering",
    description: "Design effective prompts that improve responses and overall product quality.",
    icon: SlidersHorizontal,
  },
];
