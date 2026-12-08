import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { SectorMarqueeBand } from "@/components/home/SectorMarqueeBand";
import { TrustMetrics } from "@/components/home/TrustMetrics";
import { FeaturedShowcaseSlider } from "@/components/home/FeaturedShowcaseSlider";
import { IntroServices } from "@/components/home/IntroServices";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <SectorMarqueeBand />
      <FeaturedShowcaseSlider />
      <TrustMetrics />
      <IntroServices />
      <PartnersMarquee />
      <CTASection />
    </div>
  );
}
