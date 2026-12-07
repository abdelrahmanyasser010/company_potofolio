import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { IntroServices } from "@/components/home/IntroServices";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <ServicesOverview />
      <IntroServices />
      <PartnersMarquee />
      <CTASection />
    </div>
  );
}
