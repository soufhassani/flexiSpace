import React from "react";

const FAQSection: React.FC<{ onPurchase: () => void }> = ({ onPurchase }) => {
  const faqs = [
    {
      q: "هل يناسب المساحة عندي؟",
      a: "أبعاد المكتب 140 سم × 75 سم. مثالي لغرف عرضها متران أو أكثر. قِس عرض الحائط ومساحة حركة الكرسي.",
    },
    {
      q: "كم يستغرق التوصيل؟",
      a: "عادةً 5-7 أيام عمل في المدن الرئيسية، و 7-10 في المناطق البعيدة. نؤكد نافذة التوصيل في اليوم السابق للوصول.",
    },
    {
      q: "هل التركيب صعب؟",
      a: "سيقوم خبراؤنا بتركيب مكتبك بالكامل، ما عليك سوى وضعه تلقائيًا في أي مكان تريده.",
    },
    {
      q: "هل الألوان مطابقة للواقع؟",
      a: "الصور مضبوطة على اللون النهائي. قد تظهر فروق بسيطة بسبب الإضاءة والشاشات، لكن العينات مصورة في ضوء طبيعي.",
    },
    {
      q: "ماذا لو لم يعجبني المنتج؟",
      a: "لديك 7 يومًا للاستبدال وضمان شهرً واحد. إذا وصل أي جزء تالف نستبدله بسرعة.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            الأسئلة الشائعة
          </h2>
          <p className="text-gray-600">
            إجابات سريعة على أكثر الأسئلة تكرارًا قبل الطلب.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >
              <div className="font-semibold text-gray-900 mb-2">{item.q}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button
            onClick={onPurchase}
            className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-wood-800 text-white font-semibold hover:bg-wood-900 transition-all shadow-md cursor-pointer"
          >
            جاهز للطلب؟ افتح النموذج
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
