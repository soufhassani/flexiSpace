import React from "react";
import { Truck, ShieldCheck, RotateCcw } from "lucide-react";

const DeliverySection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            التوصيل والدفع والاسترجاع ببساطة
          </h2>
          <p className="text-gray-600">
            لا مفاجآت عند الدفع: تعرف موعد الوصول، وطرق الدفع، والحماية التي تحصل عليها.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
            <div className="w-10 h-10 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center mb-4">
              <Truck size={18} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">التوصيل</h3>
            <p className="text-gray-600 text-sm">
              ٣-٥ أيام عمل في المدن الرئيسية؛ ٥-٧ أيام للمناطق الأبعد. ستتلقى نافذة التوصيل في اليوم السابق.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
            <div className="w-10 h-10 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center mb-4">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">طرق الدفع</h3>
            <p className="text-gray-600 text-sm">
              الدفع عند الاستلام في المناطق المغطاة، أو دفع إلكتروني آمن بتأكيد وفاتورة فورية.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
            <div className="w-10 h-10 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center mb-4">
              <RotateCcw size={18} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">الاسترجاع والضمان</h3>
            <p className="text-gray-600 text-sm">
              استبدال خلال ٣٠ يومًا بلا تعقيد إذا كان هناك مشكلة، مع ضمان ١٢ شهرًا على المواد والجودة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
