import React from "react";
import { Star, ArrowLeft, Check } from "lucide-react";
import Gallery from "./Gallery";
import { useVideoModalStore } from "../store/videoModalStore";
import VideoModal from "./VideoModal";

interface HeroProps {
  onPurchase: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPurchase }) => {
  const isVideoModalOpen = useVideoModalStore((state) => state.isOpen);
  const setVideoModalOpen = useVideoModalStore((state) => state.setOpen);

  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="mb-12 lg:mb-0 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-wood-100 text-wood-800 text-xs font-semibold uppercase tracking-wider mb-6">
              <Star size={12} className="fill-wood-600 text-wood-600" /> الأعلى
              مبيعًا 2024
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
              اعمل بذكاء. <br className="hidden lg:block" />
              <span className="text-wood-600">وعِش برحابة.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              المكتب الذي يتأقلم مع حياتك. حوّل مساحتك من خزانة مدمجة إلى مكتب
              كامل خلال ثوانٍ. أنيق، متين، وموفر للمساحة.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onPurchase}
                className="cursor-pointer bg-wood-800 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-wood-900 transition-all shadow-lg hover:shadow-wood-900/20 flex items-center justify-center gap-2"
              >
                اطلب الآن
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={() => setVideoModalOpen(true)}
                className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-50 transition-all flex items-center justify-center cursor-pointer"
              >
                شاهد الفيديو
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="bg-green-100 p-1 rounded-full">
                  <Check size={12} className="text-green-700" />
                </div>
                شحن مجاني
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-green-100 p-1 rounded-full">
                  <Check size={12} className="text-green-700" />
                </div>
                استرجاع خلال 30 يومًا
              </div>
            </div>
          </div>

          {/* Hero Gallery */}
          <div id="gallery" className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-wood-100 to-gray-50 rounded-[2rem] transform rotate-2"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl p-2 sm:p-4">
              <Gallery />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
