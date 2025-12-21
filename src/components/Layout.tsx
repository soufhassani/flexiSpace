import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import OrderDrawer from "./OrderDrawer";
import GalleryModal from "./GalleryModal";
import CookieConsentModal from "./CookieConsentModal";

export type LayoutContext = {
  handlePurchase: () => void;
  isDrawerOpen: boolean;
};

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handlePurchase = () => {
    setIsDrawerOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-wood-200 selection:text-wood-900">
      <Header
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onPurchase={handlePurchase}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <main className="min-h-[calc(100vh-200px)]">
        <Outlet context={{ handlePurchase, isDrawerOpen }} />
      </main>

      <Footer />

      <OrderDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <GalleryModal />
      <CookieConsentModal />
    </div>
  );
};

export default Layout;
