import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PathCards from "./components/PathCards";
import BenefitsSection from "./components/BenefitsSection";
import Testimonials from "./components/Testimonials";
import MentorsSection from "./components/MentorsSection";
import PricingSection from "./components/PricingSection";
import AdditionalOffers from "./components/AdditionalOffers";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PathCards />
        <BenefitsSection />
        <Testimonials />
        <MentorsSection />
        <PricingSection />
        <AdditionalOffers />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
