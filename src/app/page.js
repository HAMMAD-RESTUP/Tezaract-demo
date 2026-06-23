import HeroSection from "./Home/HeroSection";
import TestimonialsSection from "./Home/TestimonialsSection";
import AITransformationSection from "./Home/AITransformationSection";
import LeadersTestimonialsSection from "./Home/LeadersTestimonialsSection";
import ServicesSection from "./Home/ServicesSection";
export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f3ef] text-[#111111]">
      <HeroSection/>
      <TestimonialsSection/>
      <AITransformationSection/>
      <LeadersTestimonialsSection/>
      <ServicesSection/>
    </main>
  );
}