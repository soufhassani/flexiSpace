import React, { useState } from "react";
import {
  ShoppingBag,
  Star,
  ArrowRight,
  Check,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Truck,
  ShieldCheck,
  RotateCcw,
  Package,
} from "lucide-react";
import { FEATURES, SPECS } from "./constants";
import Gallery from "./components/Gallery";
import TestimonialSlider from "./components/TestimonialSlider";
import OrderDrawer from "./components/OrderDrawer";
import AssuranceSection from "./components/AssuranceSection";
import DeliverySection from "./components/DeliverySection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import FeaturesSection from "./components/FeaturesSection";
import Hero from "./components/Hero";
import Header from "./components/Header";
import SpecsSection from "./components/SpecsSection";
import StickyOrderNowBtn from "./components/StickyOrderNowBtn";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handlePurchase = () => {
    setIsDrawerOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-wood-200 selection:text-wood-900">
      {/* Navigation */}
      <Header
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onPurchase={handlePurchase}
        isMobileMenuOpen={isMobileMenuOpen}
      />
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
      {/* Footer */}
      <Footer />

      {/* Order Form Drawer */}
      <OrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
