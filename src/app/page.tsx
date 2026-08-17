import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Approach } from "@/components/sections/Approach";
import { DevelopmentProcess } from "@/components/sections/DevelopmentProcess";
import { BuildingWithAI } from "@/components/sections/BuildingWithAI";
import { WhyClientsChooseMe } from "@/components/sections/WhyClientsChooseMe";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/lib/constants/site";
import { BackToTop } from "@/components/shared/BackToTop";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};

/**
 * Home — assembles every section built in previous passes, in the
 * required order. Each section owns its own vertical spacing, so no
 * extra wrappers or gaps are added here.
 */
export default function HomePage() {
  return (
    <main className="bg-transparent">
      <Hero />
      <SelectedWork />
      <Approach />
      <DevelopmentProcess />
      <BuildingWithAI />
      <WhyClientsChooseMe />
      <Contact />
       <BackToTop />
    </main>
  );
}
