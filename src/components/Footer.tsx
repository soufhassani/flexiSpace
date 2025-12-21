import React from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 mt-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/">
              <span className="text-2xl font-bold tracking-tighter text-white mb-6 block">
                Flexi<span className="text-wood-400">Space</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              نصمم حلول أثاث مبتكرة تعظّم مساحة منزلك دون التنازل عن الأناقة أو
              الجودة.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-wood-400">الدعم</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  to="/terms"
                  className="hover:text-white transition-colors"
                >
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-white transition-colors"
                >
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="hover:text-white transition-colors"
                >
                  سياسة الاسترجاع
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-wood-400">تواصل</h4>
            <div className="flex space-x-4">
              <a
                target="_blank"
                href="https://web.facebook.com/profile.php?id=61585227620881"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaFacebookF size={20} />
              </a>
              <a
                target="_blank"
                href="https://www.instagram.com/flexispace_deco/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaInstagram size={20} />
              </a>
              <a
                target="_blank"
                href="https://wa.me/212662800346"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 FlexiSpace Furniture. جميع الحقوق محفوظة.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white">
              الخصوصية
            </Link>
            <Link to="/terms" className="hover:text-white">
              الشروط
            </Link>
            <Link to="/returns" className="hover:text-white">
              الاسترجاع
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
