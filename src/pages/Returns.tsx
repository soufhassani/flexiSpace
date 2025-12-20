import React from "react";
import { Link } from "react-router-dom";

const Returns: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-12 max-w-4xl mx-auto leading-relaxed">
      <header className="mb-10 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-wood-800 mb-2">
          سياسة الاسترجاع والاستبدال
        </h1>
        <p className="text-gray-600">
          نهدف لتجربة خالية من المتاعب. اقرأ تفاصيل الاسترجاع والاستبدال والضمان
          أدناه.
        </p>
      </header>

      <section className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            فترة الإرجاع
          </h2>
          <p className="text-gray-700">
            يمكنك طلب استرجاع أو استبدال خلال 7 ايام من الاستلام إذا كان المنتج
            بحالته الأصلية مع التغليف والإكسسوارات.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            المنتجات التالفة أو الناقصة
          </h2>
          <p className="text-gray-700">
            إذا وصل المنتج بتلف أو جزء مفقود، سنرسل بديلًا أو قطعة بديلة بدون
            تكلفة إضافية بعد التحقق من التفاصيل والصور.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            طريقة الاسترجاع
          </h2>
          <p className="text-gray-700">
            تواصل معنا عبر الدعم مع رقم الطلب وصور توضح الحالة. سننسق الاستلام
            أو نرشدك لأقرب نقطة تسليم حسب موقعك.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">الضمان</h2>
          <p className="text-gray-700">
            ضمان شهرًا واحدا يشمل عيوب المواد والتصنيع. لا يشمل التلف الناتج عن
            سوء الاستخدام أو التركيب المخالف للتعليمات.
          </p>
        </div>

        <div className="bg-wood-50 border border-wood-100 rounded-xl p-4 text-gray-800">
          لأي طلب استرجاع أو استبدال، وفّر رقم الطلب ووسيلة التواصل المفضلة
          لتسريع الخدمة.
        </div>
      </section>

      <footer className="mt-12">
        <Link to="/" className="text-wood-700 font-semibold hover:underline">
          العودة للصفحة الرئيسية
        </Link>
      </footer>
    </div>
  );
};

export default Returns;
