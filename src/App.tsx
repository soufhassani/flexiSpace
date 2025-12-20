import React from "react";
import { useOutletContext } from "react-router-dom";
import TestimonialSlider from "./components/TestimonialSlider";
import AssuranceSection from "./components/AssuranceSection";
import DeliverySection from "./components/DeliverySection";
import FAQSection from "./components/FAQSection";
import HowItWorks from "./components/HowItWorks";
import FeaturesSection from "./components/FeaturesSection";
import Hero from "./components/Hero";
import SpecsSection from "./components/SpecsSection";
import StickyOrderNowBtn from "./components/StickyOrderNowBtn";
import Gallery from "./components/Gallery";
import { LayoutContext } from "./components/Layout";
import VideoModal from "./components/VideoModal";

const App: React.FC = () => {
  const { handlePurchase, isDrawerOpen } = useOutletContext<LayoutContext>();

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-wood-200 selection:text-wood-900">
      {/* Hero Section */}
      <Hero onPurchase={handlePurchase} />

      {/* Features Grid */}
      <FeaturesSection />

      {/* How it works */}
      <HowItWorks />

      {/* Testimonials */}
      <section className="py-20 bg-wood-900 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-wood-700 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-wood-700 to-transparent"></div>
        <TestimonialSlider />
      </section>

      {/* Product Showcase / Specs */}
      <SpecsSection onPurchase={handlePurchase} />

      {/* Assurance / Purchase Confidence */}
      <AssuranceSection onPurchase={handlePurchase} />

      {/* Delivery / Payment / Returns clarity */}
      <DeliverySection />

      {/* FAQ */}
      <FAQSection onPurchase={handlePurchase} />

      {/* Sticky CTA */}
      {!isDrawerOpen && <StickyOrderNowBtn onPurchase={handlePurchase} />}
      <VideoModal />
    </div>
  );
};

export default App;
