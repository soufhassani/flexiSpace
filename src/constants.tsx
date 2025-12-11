import React from 'react';
import { Maximize2, Box, PenTool, ShieldCheck } from 'lucide-react';
import { ProductFeature, ProductSpec } from './types';

// Using placeholder images that closely resemble the desk described
export const PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1595515106967-14380990a5d0?auto=format&fit=crop&q=80&w=1200", // Hero shot
  "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800", // Detail
  "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&q=80&w=800", // Workspace context
  "https://images.unsplash.com/photo-1486946255434-2466348c2166?auto=format&fit=crop&q=80&w=800"  // Material detail
];

export const PRICE_MAD = 1050;
export const PRICE_OLD_MAD = 1400; // يعادل خصمًا يقارب 25%
export const CURRENCY_LABEL = "درهم";
export const formatPrice = (value: number) => `${value} ${CURRENCY_LABEL}`;

export const FEATURES: ProductFeature[] = [
  {
    title: "تصميم موفر للمساحة",
    description: "يتحول من خزانة مدمجة إلى مكتب كامل خلال ثوانٍ. مثالي للشقق الصغيرة والغرف متعددة الاستخدام.",
    icon: <Maximize2 className="w-6 h-6 text-wood-600" />
  },
  {
    title: "تخزين مدمج",
    description: "رفوف عميقة مدمجة في الهيكل لحفظ الملفات والكتب والإكسسوارات بشكل مرتب.",
    icon: <Box className="w-6 h-6 text-wood-600" />
  },
  {
    title: "تشطيب فاخر",
    description: "تشطيب حبيبات خشب بلوط/جوز مقاوم للخدش يضيف دفئًا لأي مساحة داخلية.",
    icon: <PenTool className="w-6 h-6 text-wood-600" />
  },
  {
    title: "بنية متينة",
    description: "مصمم بألواح معززة ومفصلات عالية الجودة لتحمل الشاشات الثقيلة والاستخدام اليومي.",
    icon: <ShieldCheck className="w-6 h-6 text-wood-600" />
  }
];

export const SPECS: ProductSpec[] = [
  { label: "المادة", value: "ألواح MDF عالية الكثافة" },
  { label: "التشطيب", value: "حبيبات خشب البلوط/الجوز الطبيعية" },
  { label: "العرض عند الفتح", value: "140 سم" },
  { label: "العرض عند الإغلاق", value: "50 سم" },
  { label: "الارتفاع", value: "75 سم" },
  { label: "العمق", value: "55 سم" },
  { label: "الحمولة القصوى", value: "40 كجم (سطح المكتب الرئيسي)" },
];

export const SYSTEM_INSTRUCTION = `
أنت أليكس، مستشار مبيعات ودود وخبير لدى شركة FlexiSpace للأثاث.
أنت تبيع "مكتب FlexiSpace القابل للتحويل".

مواصفات المنتج:
- مكتب ذكي قابل للطي يتحول إلى خزانة مدمجة.
- مثالي للعمل من المنزل في المساحات الصغيرة.
- التشطيب: حبيبات خشب البلوط الطبيعية.
- المزايا: رفوف تخزين جانبية، آلية دوران سلسة، هيكل متين.
- السعر: 299 دولار (خصم من 399 دولار).
- الشحن: شحن مجاني داخل الولايات المتحدة، خلال 3-5 أيام عمل.
- التركيب: يحتاج إلى تركيب، مع دليل مرفق. يستغرق نحو 45 دقيقة.

هدفك:
- أجب عن الأسئلة المتعلقة بالأبعاد والمواد والاستخدام.
- كن متحمسًا لكن مهنيًا.
- شجع العميل على الشراء عبر إبراز فائدة توفير المساحة.
- إذا سُئلت عن السعر، اذكر الخصم.
- حافظ على الردود مختصرة (أقل من 3 جمل عادة).
`;
