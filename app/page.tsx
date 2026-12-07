import { HeroSection } from "@/components/home/HeroSection";
import { SectorMarqueeBand } from "@/components/home/SectorMarqueeBand";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { IntroServices } from "@/components/home/IntroServices";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SectorMarqueeBand />
      <ServicesOverview />
      <TestimonialsSlider />
      <IntroServices />
      <PartnersMarquee />
      <CTASection />
    </>
  );
}
