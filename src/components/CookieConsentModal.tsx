import React, { useEffect, useState } from "react";
import { TbCookieManFilled } from "react-icons/tb";
import { FaCookieBite } from "react-icons/fa6";

const STORAGE_KEY = "cookie-consent";

const CookieConsentModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setIsOpen(true);
    }
  }, []);

  const handleChoice = (value: "accepted" | "refused") => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, value);
    }
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 rounded-2xl bg-white shadow-2xl border border-gray-200 p-5">
          <div className="flex items-start sm:items-center gap-7  ">
            <FaCookieBite color="#7f4836" size={40} />
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-semibold text-gray-900">
                تفضيلات الكوكيز
              </h3>
              <p className="text-sm text-gray-600">
                نحن نستخدم الكوكيز لتحسين تجربتك، تذكر تفضيلاتك، وتقديم محتوى
                وعروض أكثر ملاءمة.
                <br />
                قبولك يساعدنا على تطوير الخدمة وتسهيل عملية التصفح والطلب بشكل
                أسرع وأكثر سلاسة.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-auto flex flex-row gap-3">
            <button
              type="button"
              onClick={() => handleChoice("refused")}
              className="w-full text-sm sm:min-w-28 sm:w-auto px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors font-semibold cursor-pointer"
            >
              أرفض
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="w-full text-sm sm:min-w-28  sm:w-auto px-5 py-2.5 rounded-lg bg-wood-800 text-white hover:bg-wood-900 transition-colors font-semibold cursor-pointer"
            >
              أوافق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentModal;
