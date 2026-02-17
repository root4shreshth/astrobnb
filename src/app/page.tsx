import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SegmentationSection } from "@/components/sections/SegmentationSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustSafetySection } from "@/components/sections/TrustSafetySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { OurWorksSection } from "@/components/sections/OurWorksSection";
import { RevenueCalculator } from "@/components/sections/RevenueCalculator";
import { CTASection } from "@/components/sections/CTASection";
import { MobileStickyCTA } from "@/components/sections/MobileStickyCTA";
import { Chatbot } from "@/components/chat/Chatbot";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Header />
      <main className="relative z-[1]">
        <HeroSection />
        <SegmentationSection />
        <ComparisonSection />
        <ProcessSection />
        <TrustSafetySection />
        <ReviewsSection />
        <OurWorksSection />
        <RevenueCalculator />
        <CTASection />
      </main>
      <Footer />
      <MobileStickyCTA />
      <Chatbot />
    </>
  );
}
