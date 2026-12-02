import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About"
import { Contact } from "@/components/sections/Contact";
import { site } from "@/lib/constants/site";
import { BackToTop } from "@/components/shared/BackToTop";
import { HowItWorks } from "@/components/sections/HowItWorks";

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
      <Services />
      <HowItWorks />
      <About />
      <Contact />
      <BackToTop />
    </main>
  );
}
