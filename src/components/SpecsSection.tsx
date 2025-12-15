import React from "react";
import { Check } from "lucide-react";
import { SPECS, PRICE_MAD, PRICE_OLD_MAD, formatPrice } from "../constants";

interface SpecsSectionProps {
  onPurchase: () => void;
}

const SpecsSection: React.FC<SpecsSectionProps> = ({ onPurchase }) => {
  return (
    <section id="specs" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Context */}
          <div className="relative h-[600px] hidden lg:block rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000"
              alt="مشهد المكتب"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
              <div className="text-white text-right">
                <p className="text-2xl font-light italic">
                  "الحل المثالي لشقتي الصغيرة. يبدو كقطعة أثاث فاخرة عند
                  الإغلاق."
                </p>
                <p className="mt-4 font-semibold">ـ سارة ج.، مصممة داخلية</p>
              </div>
            </div>
          </div>

          {/* Specification List */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              المواصفات التقنية
            </h2>
            <div className="space-y-6">
              {SPECS.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-gray-100 pb-4 group"
                >
                  <span className="text-gray-500 font-medium">
                    {spec.label}
                  </span>
                  <span className="text-gray-900 font-semibold group-hover:text-wood-700 transition-colors">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Price CTA */}
            <div className="mt-12 bg-wood-50 rounded-2xl p-8 border border-wood-100">
              <div className="flex items-end gap-4 mb-2 justify-between items-start">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xl text-gray-400 line-through">
                    {formatPrice(PRICE_OLD_MAD)}
                  </span>
                  <span className="text-4xl font-bold text-wood-800">
                    {formatPrice(PRICE_MAD)}
                  </span>
                </div>
                <span className="mb-1.5 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold uppercase rounded">
                  وفّر 25%
                </span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                تغليف واقٍ مجاني، مواعيد تسليم سريعة، ودعم جاهز دائمًا.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-6">
                <li className="flex items-center gap-2 justify-start">
                  <Check size={16} className="text-wood-700" />
                  <span>سطح MDF فاخر مع هيكل فولاذي معزّز</span>
                </li>
                <li className="flex items-center gap-2 justify-start">
                  <Check size={16} className="text-wood-700" />
                  <span>مستلزمات التركيب + دليل مصوّر داخل الصندوق</span>
                </li>
                <li className="flex items-center gap-2 justify-start">
                  <Check size={16} className="text-wood-700" />
                  <span>تغليف محمي وضمان 12 شهرًا</span>
                </li>
                <li className="flex items-center gap-2 justify-start">
                  <Check size={16} className="text-wood-700" />
                  <span>الدفع عند الاستلام متاح في المناطق المغطاة</span>
                </li>
              </ul>
              <button
                onClick={onPurchase}
                className="w-full bg-wood-800 text-white py-4 rounded-xl font-bold cursor-pointer hover:bg-wood-900 transition-all shadow-lg active:scale-[0.98]"
              >
                اطلب الآن بسعر {formatPrice(PRICE_MAD)}
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">
                تتم مشاركة نافذة التوصيل قبل ٢٤ ساعة من الوصول.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
