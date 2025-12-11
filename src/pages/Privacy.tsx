import React from "react";
import { Link } from "react-router-dom";

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-12 max-w-4xl mx-auto leading-relaxed">
      <header className="mb-10 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-wood-800 mb-2">سياسة الخصوصية</h1>
        <p className="text-gray-600">
          كيف نجمع بياناتك ونحميها أثناء استخدامك لموقع FlexiSpace وخدماته.
        </p>
      </header>

      <section className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">البيانات التي نجمعها</h2>
          <p className="text-gray-700">
            نجمع بيانات الاتصال الأساسية (الاسم، الهاتف، المدينة، العنوان) عند إتمام الطلب، وبيانات الاستخدام المجهولة
            مثل الصفحات التي تزورها لتحسين التجربة.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">استخدام البيانات</h2>
          <p className="text-gray-700">
            نستخدم بياناتك لتجهيز الطلبات، التواصل بخصوص التسليم، وتحسين المحتوى والإعلانات. لا نبيع بياناتك لأي طرف ثالث.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">مشاركة البيانات</h2>
          <p className="text-gray-700">
            تتم مشاركة البيانات فقط مع مزودي الخدمات اللوجستية والدفع لتلبية الطلب، ومع تحليلات مجهولة لتحسين الأداء.
            نلزم شركاءنا بحماية بياناتك وعدم استخدامها إلا لما جُمعت لأجله.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">حقوقك</h2>
          <p className="text-gray-700">
            يمكنك طلب تصحيح بياناتك أو حذفها أو إيقاف التواصل التسويقي في أي وقت عبر قنوات الدعم الخاصة بنا.
          </p>
        </div>

        <div className="bg-wood-50 border border-wood-100 rounded-xl p-4 text-gray-800">
          لأي استفسار حول الخصوصية، تواصل معنا عبر الدعم أو الهاتف المدرج في صفحة الاتصال.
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

export default Privacy;
