import React from "react";
import { Package, Truck, ShieldCheck } from "lucide-react";

const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            كيف يعمل
          </h2>
          <p className="text-gray-600">
            مسار سريع وسلس من اختيار التهيئة إلى تجهيز المكتب وتقديم الدعم.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "اختر إعدادك",
              desc: "حدد اللمسة النهائية وأدخل بياناتك لنجهز الحزمة المناسبة.",
              icon: <Package className="w-6 h-6 text-wood-700" />,
            },
            {
              title: "توصيل سريع",
              desc: "تسليم خلال ٣-٥ أيام عمل بتغليف محمي وتحديثات للحالة.",
              icon: <Truck className="w-6 h-6 text-wood-700" />,
            },
            {
              title: "تركيب سهل + دعم",
              desc: "دليل واضح داخل الصندوق، خطوات خفيفة الأدوات، ودعم مباشر عند الحاجة.",
              icon: <ShieldCheck className="w-6 h-6 text-wood-700" />,
            },
          ].map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-gray-100 shadow-sm bg-gray-50/60"
            >
              <div className="w-12 h-12 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center mb-4">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
