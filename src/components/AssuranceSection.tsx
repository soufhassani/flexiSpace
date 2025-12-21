import React from "react";

const AssuranceSection: React.FC<{ onPurchase: () => void }> = ({
  onPurchase,
}) => {
  return (
    <section className="py-20 bg-wood-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            اشترِ بثقة وراحة بال
          </h2>
          <p className="text-gray-600 text-lg">
            خدمة شاملة من لحظة الضغط على زر الشراء حتى وصول المكتب جاهزًا
            للاستخدام.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "شحن مجاني وسريع",
              desc: "توصيل إلى باب المنزل خلال 3-5 أيام عمل مع تتبع مباشر.",
            },
            {
              title: "تركيب احترافي",
              desc: "فريق مختص يركب لك المكتب في دقائق ويشرح آلية الطي.",
            },
            {
              title: "ضمان سنتين",
              desc: "حماية كاملة على الهيكل والمفصلات ضد أي عيوب تصنيع.",
            },
            {
              title: "استرجاع خلال 30 يومًا",
              desc: "جربه في مساحتك، وإن لم يناسبك نسترجعه بدون متاعب.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-wood-100 bg-white shadow-sm hover:shadow-md transition-all p-6 text-right"
            >
              <div className="w-12 h-12 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center font-bold mb-4">
                {idx + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onPurchase}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-wood-800 text-white font-bold text-lg hover:bg-wood-900 transition-all shadow-lg active:scale-[0.98] cursor-pointer"
          >
            اطلب مكتبك الآن
          </button>
          <p className="text-sm text-gray-500 mt-3">
            جاهزون للرد على أي استفسار عبر الهاتف أو الواتساب قبل الشراء.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AssuranceSection;
