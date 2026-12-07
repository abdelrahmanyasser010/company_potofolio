import { HeroSection } from "@/components/home/HeroSection";
import { IntroServices } from "@/components/home/IntroServices";
import { FeaturedShowcaseSlider } from "@/components/home/FeaturedShowcaseSlider";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { SectorMarqueeBand } from "@/components/home/SectorMarqueeBand";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroServices />
      <FeaturedShowcaseSlider />
      <ServicesOverview />
      <PartnersMarquee />
      <SectorMarqueeBand />
      <CTASection />
    </>
  );
}
