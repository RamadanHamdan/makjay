import SequenceScroll from "@/components/SequenceScroll";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import BentoSection from "@/components/BentoSection";
import StatsSection from "@/components/StatsSection";
import TestimonialSection from "@/components/TestimonialSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black relative">
      <Navbar />
      <SequenceScroll />

      {/* Overlapping Sections */}
      <div className="relative z-10 -mt-[100vh]">
        <AboutSection />
        <BentoSection />
        <StatsSection />
        <TestimonialSection />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
