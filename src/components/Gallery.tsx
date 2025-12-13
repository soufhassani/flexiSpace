import React, { useRef, useState } from "react";
import { PRODUCT_IMAGES } from "../constants";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GalleryModal from "./GalleryModal";

// Since we cannot import CSS in this environment, it is loaded in index.html

const Gallery: React.FC = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const openModal = () => {
    setModalIndex(activeIndex);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
        {/* Main Large Image Swiper */}
        <div className="lg:col-span-9 h-[400px] lg:h-full relative overflow-hidden rounded-2xl group cursor-grab active:cursor-grabbing">
          <Swiper
            spaceBetween={10}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            effect={"fade"}
            fadeEffect={{ crossFade: true }}
            loop={true}
            thumbs={{
              swiper:
                thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
            }}
            modules={[FreeMode, Navigation, Thumbs, EffectFade]}
            onBeforeInit={(swiper) => {
              if (typeof swiper.params.navigation !== "boolean") {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            onSwiper={(swiper) => {
              // Ensure navigation elements are set after refs are available
              setTimeout(() => {
                swiper.navigation.destroy();
                swiper.navigation.init();
                swiper.navigation.update();
              });
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="h-full w-full"
          >
            {PRODUCT_IMAGES.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div
                  className="relative h-full w-full overflow-hidden cursor-zoom-in"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onClick={openModal}
                >
                  <img
                    src={img}
                    alt={`عرض فليكسي ديسك ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out"
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isHovering ? "scale(1.2)" : "scale(1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 sm:px-5 z-10">
            <button
              ref={prevRef}
              className="pointer-events-auto cursor-pointer inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/60 text-white shadow-lg ring-1 ring-white/40 backdrop-blur hover:bg-black/75 hover:-translate-x-0.5 transition-all"
              aria-label="الشريحة السابقة"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              ref={nextRef}
              className="pointer-events-auto cursor-pointer inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/60 text-white shadow-lg ring-1 ring-white/40 backdrop-blur hover:bg-black/75 hover:translate-x-0.5 transition-all"
              aria-label="الشريحة التالية"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Thumbnails Swiper */}
        <div className="lg:col-span-3 h-24 lg:h-full w-full">
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={16}
            slidesPerView={3}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            direction="horizontal"
            className="h-full w-full thumbs-gallery"
            breakpoints={{
              1024: {
                slidesPerView: 4,
                direction: "vertical",
                spaceBetween: 16,
              },
            }}
          >
            {PRODUCT_IMAGES.map((img, idx) => (
              <SwiperSlide
                key={idx}
                className="cursor-pointer rounded-xl overflow-hidden !h-auto"
              >
                <div
                  className={`w-full h-full rounded-xl overflow-hidden border-2 transition-all ${
                    activeIndex === idx
                      ? "border-wood-600 ring-2 ring-wood-200 ring-offset-2 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`مصغّر ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {isModalOpen && (
        <GalleryModal
          images={PRODUCT_IMAGES}
          initialIndex={modalIndex}
          onClose={closeModal}
          onSlideChange={(idx) => {
            setModalIndex(idx);
            setActiveIndex(idx);
          }}
        />
      )}
    </>
  );
};

export default Gallery;
