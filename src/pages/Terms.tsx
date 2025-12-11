import React from "react";
import { Link } from "react-router-dom";

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-12 max-w-4xl mx-auto leading-relaxed">
      <header className="mb-10 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-wood-800 mb-2">الشروط والأحكام</h1>
        <p className="text-gray-600">
          استخدامك لموقع وخدمات FlexiSpace يعني موافقتك على هذه الشروط.
        </p>
      </header>

      <section className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">الطلبات والدفع</h2>
          <p className="text-gray-700">
            الأسعار معروضة بالدرهم وتشمل الضرائب إن وجدت. إتمام الطلب يتطلب بيانات صحيحة، ويمكن الدفع عند الاستلام في
            المناطق المغطاة أو إلكترونيًا عبر بوابات آمنة.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">التسليم</h2>
          <p className="text-gray-700">
            يتم التسليم خلال المدد المعلنة بحسب موقعك. سنشارك نافذة التوصيل قبل 24 ساعة. أي تأخير خارج عن إرادتنا سيتم
            إبلاغك به.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">الاستخدام المقبول</h2>
          <p className="text-gray-700">
            يمنع إساءة استخدام الموقع أو محاولة التدخل الفني في عمله. أي نشاط احتيالي يؤدي لإلغاء الطلب وحظر الحساب.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">الضمان والمسؤولية</h2>
          <p className="text-gray-700">
            يشمل المنتج ضمانًا على المواد والتصنيع حسب ما هو مذكور. لا نتحمل أضرارًا ناجمة عن تركيب مخالف للتعليمات أو
            استخدام خارج نطاق التصميم.
          </p>
        </div>

        <div className="bg-wood-50 border border-wood-100 rounded-xl p-4 text-gray-800">
          بالمتابعة في الموقع، أنت توافق على هذه الشروط. لمزيد من التفاصيل أو الاستفسارات، تواصل مع فريق الدعم.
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

export default Terms;
