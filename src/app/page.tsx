import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Approach } from "@/components/sections/Approach";
import { DevelopmentProcess } from "@/components/sections/DevelopmentProcess";
import { BuildingWithAI } from "@/components/sections/BuildingWithAI";
import { WhyClientsChooseMe } from "@/components/sections/WhyClientsChooseMe";
import { ProofOfWork } from "@/components/sections/ProofOfWork";
import { WhatsNext } from "@/components/sections/WhatsNext";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/lib/constants/site";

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
    <main className="bg-bg">
      <Hero />
      <SelectedWork />
      <Approach />
      <DevelopmentProcess />
      <BuildingWithAI />
      <WhyClientsChooseMe />
      <ProofOfWork />
      <WhatsNext />
      <Contact />
    </main>
  );
}
