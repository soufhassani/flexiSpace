import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

const TESTIMONIALS = [
  {
    id: 1,
    text: "هذا المكتب غيّر شقتي الصغيرة. أخيرًا أعمل براحة دون التضحية بالمساحة. التحويل بين الوضعين سلس جدًا.",
    author: "سارة الجبري",
    role: "مصممة جرافيك",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 2,
    text: "جودة التصنيع ممتازة. إحساس الخشب متين والآلية ثابتة بشكل لافت. أضع شاشتين ثقيلتين بدون أي اهتزاز.",
    author: "ماهر الشامي",
    role: "مهندس برمجيات",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 3,
    text: "أنِيق وعملي وذكي. يبدو كخزانة فاخرة عند الإغلاق، وضيوفي دائمًا يندهشون عندما أكشف أنه مكتبي.",
    author: "إيلينا حداد",
    role: "مهندسة ديكور",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

const TestimonialSlider: React.FC = () => {
  const [swiperInstance, setSwiperInstance] = useState<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Quote Icon Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 opacity-10 text-white pointer-events-none">
        <Quote size={120} />
      </div>

      <div className="relative z-10 min-h-[350px] sm:min-h-[300px]">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          spaceBetween={50}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="h-full"
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col items-center justify-center text-center pb-8 pt-4">
                <div className="mb-6">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-20 h-20 rounded-full border-4 border-wood-700 shadow-lg object-cover mx-auto"
                  />
                </div>
                
                <blockquote className="text-xl md:text-2xl font-light text-wood-50 leading-relaxed mb-6 max-w-2xl italic">
                  "{item.text}"
                </blockquote>
                
                <div className="mt-auto">
                  <div className="font-bold text-white text-lg">{item.author}</div>
                  <div className="text-wood-400 text-sm font-medium uppercase tracking-wide">{item.role}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-4 mt-2 z-20 relative">
        <button 
          onClick={() => swiperInstance?.slidePrev()} 
          className="p-2 rounded-full text-wood-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer" 
          aria-label="التوصية السابقة"
        >
          <ChevronRight size={24} />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => swiperInstance?.slideToLoop(idx)}
              aria-label={`الذهاب إلى التوصية ${idx + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'bg-wood-400 w-6' : 'bg-wood-800 hover:bg-wood-600'
              }`}
            />
          ))}
        </div>
        <button 
          onClick={() => swiperInstance?.slideNext()} 
          className="p-2 rounded-full text-wood-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer" 
          aria-label="التوصية التالية"
        >
          <ChevronLeft size={24} />
        </button>
      </div>
    </div>
  );
};

export default TestimonialSlider;
