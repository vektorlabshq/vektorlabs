import { existsSync } from "node:fs";
import path from "node:path";
import { ConsultationCtaSection } from "@/components/ConsultationCtaSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { Footer } from "@/components/Footer";
import { PricingSection } from "@/components/PricingSection";
import { Hero } from "@/components/sections/hero/Hero";
import { WhatWeBuildSection } from "@/components/WhatWeBuildSection";
import { WhyVektorSection } from "@/components/WhyVektorSection";
import { PROJECTS } from "@/data/projects";

/** Screenshots live in /public/projects; missing files get the blueprint fallback frame. */
function getAvailableProjectImages() {
  return PROJECTS.filter((project) =>
    existsSync(path.join(process.cwd(), "public", project.image.replace(/^\/+/, "")))
  ).map((project) => project.image);
}

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <WhatWeBuildSection />
        <FeaturedWorkSection availableImages={getAvailableProjectImages()} />
        <WhyVektorSection />
        <PricingSection />
        <ConsultationCtaSection />
      </main>
      <Footer />
    </>
  );
}
