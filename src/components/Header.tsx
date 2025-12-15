import React from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { formatPrice, PRICE_MAD } from "../constants";
import { Link } from "react-router-dom";

interface HeaderProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onPurchase: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isMobileMenuOpen,
  onToggleMobileMenu,
  onPurchase,
}) => {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="shrink-0 flex items-center">
            <Link to="/">
              <span className="text-2xl font-bold tracking-tighter text-wood-800">
                Flexi<span className="text-wood-500">Space</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <button
              onClick={onPurchase}
              className="cursor-pointer bg-wood-800 text-white px-5 py-2 rounded-full hover:bg-wood-900 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              اطلب الآن بـ {formatPrice(PRICE_MAD)} <ShoppingBag size={16} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden w-fit">
            <div>
              <button
                onClick={onPurchase}
                className="cursor-pointer w-fit bg-wood-800 text-white text-xs px-5 py-3 rounded-lg hover:bg-wood-900 transition-colors font-medium"
              >
                اطلب الآن بـ {formatPrice(PRICE_MAD)}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {/* {isMobileMenuOpen && (
        
      )} */}
    </nav>
  );
};

export default Header;
